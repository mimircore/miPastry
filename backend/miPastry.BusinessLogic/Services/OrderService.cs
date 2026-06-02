using AutoMapper;
using Microsoft.EntityFrameworkCore;
using miPastry.Model.Order;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class OrderService : IOrderService
{
    private readonly IRepository<Order> _orders;
    private readonly IRepository<Product> _products;
    private readonly IRepository<Promotion> _promotions;
    private readonly IMapper _mapper;

    public OrderService(
        IRepository<Order> orders,
        IRepository<Product> products,
        IRepository<Promotion> promotions,
        IMapper mapper)
    {
        _orders = orders;
        _products = products;
        _promotions = promotions;
        _mapper = mapper;
    }

    private static Func<IQueryable<Order>, IQueryable<Order>> WithGraph()
        => q => q.Include(o => o.Items).ThenInclude(i => i.Product)
                 .Include(o => o.Promotion).Include(o => o.Payment);

    public async Task<IEnumerable<OrderDto>> GetAllAsync(CancellationToken ct = default)
    {
        var orders = await _orders.GetAllAsync(include: WithGraph(), ct: ct);
        return _mapper.Map<IEnumerable<OrderDto>>(orders);
    }

    public async Task<IEnumerable<OrderDto>> GetByUserAsync(int userId, CancellationToken ct = default)
    {
        var orders = await _orders.GetAllAsync(
            o => o.UserId == userId, include: WithGraph(), ct: ct);
        return _mapper.Map<IEnumerable<OrderDto>>(orders);
    }

    public async Task<OrderDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _orders.GetByIdAsync(id, include: WithGraph(), ct: ct);
        return entity is null ? null : _mapper.Map<OrderDto>(entity);
    }

    public async Task<OrderDto> CreateAsync(CreateOrderDto dto, CancellationToken ct = default)
    {
        var productIds = dto.Items.Select(i => i.ProductId).Distinct().ToList();
        var products = (await _products.GetAllAsync(
                p => productIds.Contains(p.Id), ct: ct))
            .ToDictionary(p => p.Id);

        var missing = productIds.Where(id => !products.ContainsKey(id)).ToList();
        if (missing.Count > 0)
            throw new InvalidOperationException(
                $"Unknown products: {string.Join(", ", missing)}");

        var order = new Order
        {
            UserId = dto.UserId,
            CreatedAt = DateTime.UtcNow,
            PromotionId = dto.PromotionId,
            Items = dto.Items
                .Select(i => new OrderItem
                {
                    ProductId = i.ProductId,
                    Quantity = i.Quantity,
                    UnitPrice = products[i.ProductId].Price
                })
                .ToList()
        };

        order.Payment = new Payment
        {
            Method = dto.PaymentMethod.ToLower() == "cash" ? miPastry.Domain.Enums.PaymentMethod.Cash : miPastry.Domain.Enums.PaymentMethod.Card,
            PaidAt = DateTime.UtcNow
        };

        var subtotal = order.Items.Sum(i => i.UnitPrice * i.Quantity);
        var deliveryFee = 5m;
        order.Total = await ApplyDiscountAsync(subtotal, dto.PromotionId, ct) + deliveryFee;

        await _orders.AddAsync(order, ct);
        await _orders.SaveChangesAsync(ct);

        var fresh = await _orders.GetByIdAsync(order.Id, include: WithGraph(), ct: ct);
        return _mapper.Map<OrderDto>(fresh!);
    }

    public async Task<OrderDto?> UpdateAsync(int id, UpdateOrderDto dto, CancellationToken ct = default)
    {
        var entity = await _orders.GetByIdAsync(
            id, include: q => q.Include(o => o.Items), ct: ct);
        if (entity is null) return null;

        entity.Status = dto.Status;
        entity.PromotionId = dto.PromotionId;

        var subtotal = entity.Items.Sum(i => i.UnitPrice * i.Quantity);
        var deliveryFee = 5m;
        entity.Total = await ApplyDiscountAsync(subtotal, dto.PromotionId, ct) + deliveryFee;

        _orders.Update(entity);
        await _orders.SaveChangesAsync(ct);

        var fresh = await _orders.GetByIdAsync(id, include: WithGraph(), ct: ct);
        return _mapper.Map<OrderDto>(fresh!);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var entity = await _orders.GetByIdAsync(id, ct: ct);
        if (entity is null) return false;

        _orders.Remove(entity);
        await _orders.SaveChangesAsync(ct);
        return true;
    }

    private async Task<decimal> ApplyDiscountAsync(
        decimal subtotal, int? promotionId, CancellationToken ct)
    {
        if (promotionId is null) return subtotal;

        var promo = await _promotions.GetByIdAsync(promotionId.Value, ct: ct);
        if (promo is null || !promo.IsActive) return subtotal;

        var now = DateTime.UtcNow;
        if (now < promo.ValidFrom || now > promo.ValidUntil) return subtotal;

        var discounted = subtotal * (1m - promo.DiscountPercent / 100m);
        return Math.Round(discounted, 2, MidpointRounding.AwayFromZero);
    }
}
