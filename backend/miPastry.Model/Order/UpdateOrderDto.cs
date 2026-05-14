using miPastry.Domain.Enums;

namespace miPastry.Model.Order;

public class UpdateOrderDto
{
    public OrderStatus Status { get; set; }
    public int? PromotionId { get; set; }
}
