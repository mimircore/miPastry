using miPastry.Model.Shared;

namespace miPastry.Model.Order;

public class OrderItemDto
{
    public int Id { get; set; }
    public IdNameDto Product { get; set; } = new();
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
}
