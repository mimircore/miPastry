using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Order;

public class CreateOrderItemDto
{
    [Required] public int ProductId { get; set; }
    [Range(1, 1000)] public int Quantity { get; set; }
}
