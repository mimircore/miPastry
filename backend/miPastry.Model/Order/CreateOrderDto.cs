using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Order;

public class CreateOrderDto
{
    [Required] public int UserId { get; set; }
    public int? PromotionId { get; set; }

    [MinLength(1)]
    public List<CreateOrderItemDto> Items { get; set; } = new();
    
    public string PaymentMethod { get; set; } = "card";
}
