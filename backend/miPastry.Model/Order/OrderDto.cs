using miPastry.Domain.Enums;

namespace miPastry.Model.Order;

public class OrderDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public DateTime CreatedAt { get; set; }
    public OrderStatus Status { get; set; }
    public decimal Total { get; set; }
    public int? PromotionId { get; set; }
    public string? PaymentMethod { get; set; }
    public List<OrderItemDto> Items { get; set; } = new();
}
