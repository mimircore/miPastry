using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Product;

public class UpdateProductDto
{
    [Required, MaxLength(128)] public string Name { get; set; } = string.Empty;
    [MaxLength(1024)] public string? Description { get; set; }

    [Range(0, 100000)] public decimal Price { get; set; }
    [Required, MaxLength(512)] public string Image { get; set; } = string.Empty;

    [Required] public int CategoryId { get; set; }
    public int Likes { get; set; }

    public List<int> IngredientIds { get; set; } = new();
}
