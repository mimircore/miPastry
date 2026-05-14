using AutoMapper;
using Microsoft.EntityFrameworkCore;
using miPastry.Model.Order;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class OrderItemService : IOrderItemService
{
    private readonly IRepository<OrderItem> _items;
    private readonly IRepository<Product> _products;
    private readonly IMapper _mapper;

    public OrderItemService(
        IRepository<OrderItem> items,
        IRepository<Product> products,
        IMapper mapper)
    {
        _items = items;
        _products = products;
        _mapper = mapper;
    }

    public async Task<IEnumerable<OrderItemDto>> GetByOrderAsync(int orderId, CancellationToken ct = default)
    {
        var rows = await _items.GetAllAsync(
            i => i.OrderId == orderId,
            include: q => q.Include(i => i.Product),
            ct: ct);
        return _mapper.Map<IEnumerable<OrderItemDto>>(rows);
    }

    public async Task<OrderItemDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _items.GetByIdAsync(
            id, include: q => q.Include(i => i.Product), ct: ct);
        return entity is null ? null : _mapper.Map<OrderItemDto>(entity);
    }

    public async Task<OrderItemDto> CreateAsync(int orderId, CreateOrderItemDto dto, CancellationToken ct = default)
    {
        var product = await _products.GetByIdAsync(dto.ProductId, ct: ct)
            ?? throw new InvalidOperationException($"Product {dto.ProductId} not found.");

        var entity = new OrderItem
        {
            OrderId = orderId,
            ProductId = dto.ProductId,
            Quantity = dto.Quantity,
            UnitPrice = product.Price
        };

        await _items.AddAsync(entity, ct);
        await _items.SaveChangesAsync(ct);

        var fresh = await _items.GetByIdAsync(
            entity.Id, include: q => q.Include(i => i.Product), ct: ct);
        return _mapper.Map<OrderItemDto>(fresh!);
    }

    public async Task<OrderItemDto?> UpdateAsync(int id, CreateOrderItemDto dto, CancellationToken ct = default)
    {
        var entity = await _items.GetByIdAsync(id, ct: ct);
        if (entity is null) return null;

        var product = await _products.GetByIdAsync(dto.ProductId, ct: ct)
            ?? throw new InvalidOperationException($"Product {dto.ProductId} not found.");

        entity.ProductId = dto.ProductId;
        entity.Quantity = dto.Quantity;
        entity.UnitPrice = product.Price;

        _items.Update(entity);
        await _items.SaveChangesAsync(ct);

        var fresh = await _items.GetByIdAsync(
            entity.Id, include: q => q.Include(i => i.Product), ct: ct);
        return _mapper.Map<OrderItemDto>(fresh!);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var entity = await _items.GetByIdAsync(id, ct: ct);
        if (entity is null) return false;

        _items.Remove(entity);
        await _items.SaveChangesAsync(ct);
        return true;
    }
}
