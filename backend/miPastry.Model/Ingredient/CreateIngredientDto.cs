using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Ingredient;

public class CreateIngredientDto
{
    [Required, MaxLength(128)] public string Name { get; set; } = string.Empty;
    public bool IsAllergen { get; set; }
}
