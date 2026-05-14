using miPastry.Model.Shared;

namespace miPastry.Model.Product;

public class ProductDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public decimal Price { get; set; }
    public string Image { get; set; } = string.Empty;
    public int Likes { get; set; }

    public IdNameDto? Category { get; set; }
    public List<IdNameDto> Ingredients { get; set; } = new();
}
