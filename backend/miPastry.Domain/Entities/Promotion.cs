namespace miPastry.Domain.Entities;

public class Promotion
{
    public int Id { get; set; }

    public string Code { get; set; } = string.Empty;
    public string? Description { get; set; }

    public decimal DiscountPercent { get; set; }

    public DateTime ValidFrom { get; set; }
    public DateTime ValidUntil { get; set; }

    public bool IsActive { get; set; }

    public ICollection<Order> Orders { get; set; } = new List<Order>();
}
