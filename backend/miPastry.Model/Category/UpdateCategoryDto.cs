using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Category;

public class UpdateCategoryDto
{
    [Required, MaxLength(64)] public string Name { get; set; } = string.Empty;
    [MaxLength(512)] public string? Description { get; set; }
}
