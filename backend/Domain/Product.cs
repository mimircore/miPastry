using System.ComponentModel.DataAnnotations;

namespace MiPastry.Api.Domain;

public class Product
{
    [Key]
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Name { get; set; } = string.Empty;
    public double Price { get; set; }
    public string Category { get; set; } = string.Empty;
    public string Image { get; set; } = string.Empty;
    public int Likes { get; set; } = 0;
}
