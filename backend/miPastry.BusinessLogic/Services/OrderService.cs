using AutoMapper;
using Microsoft.EntityFrameworkCore;
using miPastry.BusinessLogic.DTOs;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain;
using miPastry.Infrastructure.Data;

namespace miPastry.BusinessLogic.Services;

public class OrderService : IOrderService
{
    private readonly AppDbContext _db;
    private readonly IMapper _mapper;

    public OrderService(AppDbContext db, IMapper mapper)
    {
        _db = db;
        _mapper = mapper;
    }

    public async Task<IEnumerable<OrderDto>> GetAllOrdersAsync()
    {
        var orders = await _db.Orders.ToListAsync();
        return _mapper.Map<IEnumerable<OrderDto>>(orders);
    }

    public async Task<OrderDto?> GetOrderByIdAsync(string id)
    {
        var order = await _db.Orders.FindAsync(id);
        return order is null ? null : _mapper.Map<OrderDto>(order);
    }

    public async Task<IEnumerable<OrderDto>> GetOrdersByUserEmailAsync(string email)
    {
        var orders = await _db.Orders
            .Where(o => o.UserEmail == email)
            .ToListAsync();
        return _mapper.Map<IEnumerable<OrderDto>>(orders);
    }

    public async Task<OrderDto> CreateOrderAsync(OrderDto orderDto)
    {
        var order = _mapper.Map<Order>(orderDto);
        order.Id = Guid.NewGuid().ToString();
        order.Date = DateTime.UtcNow.ToString("o");

        _db.Orders.Add(order);
        await _db.SaveChangesAsync();

        return _mapper.Map<OrderDto>(order);
    }

    public async Task<bool> DeleteOrderAsync(string id)
    {
        var order = await _db.Orders.FindAsync(id);
        if (order is null) return false;

        _db.Orders.Remove(order);
        await _db.SaveChangesAsync();
        return true;
    }
}
