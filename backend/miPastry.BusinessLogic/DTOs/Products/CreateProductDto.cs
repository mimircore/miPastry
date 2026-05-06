using System.ComponentModel.DataAnnotations;

namespace miPastry.BusinessLogic.DTOs.Products;

public class CreateProductDto
{
    [Required, MinLength(3)]
    public string Name { get; set; } = string.Empty;
    
    [Range(0.01, 10000.0)]
    public double Price { get; set; }
    
    [Required]
    public string Category { get; set; } = string.Empty;
    
    [Url]
    public string Image { get; set; } = string.Empty;
}
