using miPastry.BusinessLogic.DTOs;

namespace miPastry.BusinessLogic.Interfaces;

public interface IOrderService
{
    Task<IEnumerable<OrderDto>> GetAllOrdersAsync();
    Task<OrderDto?> GetOrderByIdAsync(string id);
    Task<IEnumerable<OrderDto>> GetOrdersByUserEmailAsync(string email);
    Task<OrderDto> CreateOrderAsync(OrderDto orderDto);
    Task<bool> DeleteOrderAsync(string id);
}
