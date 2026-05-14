using miPastry.Model.Order;

namespace miPastry.BusinessLogic.Interfaces;

public interface IOrderItemService
{
    Task<IEnumerable<OrderItemDto>> GetByOrderAsync(int orderId, CancellationToken ct = default);
    Task<OrderItemDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<OrderItemDto> CreateAsync(int orderId, CreateOrderItemDto dto, CancellationToken ct = default);
    Task<OrderItemDto?> UpdateAsync(int id, CreateOrderItemDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}
