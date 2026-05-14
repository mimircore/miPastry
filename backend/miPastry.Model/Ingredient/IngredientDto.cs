namespace miPastry.Model.Ingredient;

public class IngredientDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public bool IsAllergen { get; set; }
}
