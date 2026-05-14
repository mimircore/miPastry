namespace miPastry.Domain.Entities;

public class Ingredient
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;
    public bool IsAllergen { get; set; }

    public ICollection<Product> Products { get; set; } = new List<Product>();
}
