using Microsoft.EntityFrameworkCore;
using miPastry.Domain.Entities;

namespace miPastry.DataAccess.Data;

public static class DbInitializer
{
    public static async Task SeedAsync(AppDbContext db)
    {
        await SeedCategoriesAsync(db);
        await SeedIngredientsAsync(db);
        await SeedProductsAsync(db);
        await SeedAdminUserAsync(db);
        await SeedPromotionsAsync(db);
    }

    private static async Task SeedCategoriesAsync(AppDbContext db)
    {
        if (await db.Categories.AnyAsync()) return;

        db.Categories.AddRange(
            new Category { Name = "Pastry", Description = "Classic French pastries" },
            new Category { Name = "Cake", Description = "Whole cakes and slices" },
            new Category { Name = "Cookie", Description = "Cookies and macarons" },
            new Category { Name = "Tart", Description = "Tarts and pies" });

        await db.SaveChangesAsync();
    }

    private static async Task SeedIngredientsAsync(AppDbContext db)
    {
        var existing = await db.Ingredients.Select(i => i.Name).ToListAsync();
        var toAdd = new List<Ingredient>();
        var allIngredients = new[] {
            new Ingredient { Name = "Wheat flour", IsAllergen = true },
            new Ingredient { Name = "Butter", IsAllergen = true },
            new Ingredient { Name = "Sugar", IsAllergen = false },
            new Ingredient { Name = "Egg", IsAllergen = true },
            new Ingredient { Name = "Dark chocolate", IsAllergen = false },
            new Ingredient { Name = "Strawberry", IsAllergen = false },
            new Ingredient { Name = "Almond flour", IsAllergen = true },
            new Ingredient { Name = "Cream Cheese", IsAllergen = true },
            new Ingredient { Name = "Lemon", IsAllergen = false },
            new Ingredient { Name = "Apple", IsAllergen = false },
            new Ingredient { Name = "Hazelnut", IsAllergen = true },
            new Ingredient { Name = "Raspberry", IsAllergen = false },
            new Ingredient { Name = "Oats", IsAllergen = true },
            new Ingredient { Name = "Pistachio", IsAllergen = true },
            new Ingredient { Name = "Peanut Butter", IsAllergen = true },
            new Ingredient { Name = "Cocoa Powder", IsAllergen = false }
        };

        foreach(var i in allIngredients)
            if(!existing.Contains(i.Name)) toAdd.Add(i);

        if(toAdd.Any()) {
            db.Ingredients.AddRange(toAdd);
            await db.SaveChangesAsync();
        }
    }

    private static async Task SeedProductsAsync(AppDbContext db)
    {
        var pastry = await db.Categories.FirstAsync(c => c.Name == "Pastry");
        var cake = await db.Categories.FirstAsync(c => c.Name == "Cake");
        var cookie = await db.Categories.FirstAsync(c => c.Name == "Cookie");
        var tart = await db.Categories.FirstAsync(c => c.Name == "Tart");

        var ing = await db.Ingredients.ToDictionaryAsync(i => i.Name);

        var seedData = new List<(string Name, decimal Price, string Image, int CategoryId, string[] Ingredients)>
        {
            ("Almond Croissant", 3.5m, "https://images.unsplash.com/photo-1649542181703-33cc4f373b28?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", pastry.Id, new[]{"Wheat flour", "Butter", "Almond flour"}),
            ("Pain au Chocolat", 3m, "https://plus.unsplash.com/premium_photo-1667806845059-51fa9165bda1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", pastry.Id, new[]{"Wheat flour", "Butter", "Dark chocolate"}),
            ("Cinnamon Roll", 4.2m, "https://images.unsplash.com/photo-1645995575875-ea6511c9d127?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2lubmFtb24lMjBSb2xsfGVufDB8fDB8fHww", pastry.Id, new[]{"Wheat flour", "Butter", "Sugar"}),
            ("Berry Danish", 3.8m, "https://images.unsplash.com/photo-1763683944193-c4635a3d3999?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", pastry.Id, new[]{"Wheat flour", "Butter", "Strawberry", "Raspberry"}),
            ("Apple Turnover", 3.5m, "https://images.unsplash.com/photo-1657313938000-23c4322dbe22?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", pastry.Id, new[]{"Wheat flour", "Butter", "Apple", "Sugar"}),
            
            ("Red Velvet Cake", 6m, "https://plus.unsplash.com/premium_photo-1713447395823-2e0b40b75a89?q=80&w=682&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cake.Id, new[]{"Wheat flour", "Sugar", "Egg", "Cocoa Powder", "Cream Cheese"}),
            ("Tiramisu Slice", 6.5m, "https://plus.unsplash.com/premium_photo-1695028378225-97fbe39df62a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cake.Id, new[]{"Egg", "Sugar", "Cream Cheese", "Cocoa Powder"}),
            ("Black Forest Gateau", 7m, "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=803&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cake.Id, new[]{"Wheat flour", "Sugar", "Egg", "Cocoa Powder", "Dark chocolate"}),
            ("Lemon Drizzle Cake", 5m, "https://plus.unsplash.com/premium_photo-1716918179075-d81daab96c4e?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cake.Id, new[]{"Wheat flour", "Butter", "Sugar", "Egg", "Lemon"}),
            ("New York Cheesecake", 6.5m, "https://plus.unsplash.com/premium_photo-1726776226061-a23ad8810ed5?q=80&w=711&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cake.Id, new[]{"Cream Cheese", "Sugar", "Egg", "Butter"}),
            
            ("Chocolate Chip Cookie", 2m, "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cookie.Id, new[]{"Wheat flour", "Butter", "Sugar", "Egg", "Dark chocolate"}),
            ("Oatmeal Raisin Cookie", 1.8m, "https://images.unsplash.com/photo-1588345274200-42aa29063b78?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cookie.Id, new[]{"Wheat flour", "Butter", "Sugar", "Egg", "Oats"}),
            ("Pistachio Macaron", 2.5m, "https://plus.unsplash.com/premium_photo-1675806257134-2d3e30833d05?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cookie.Id, new[]{"Almond flour", "Sugar", "Egg", "Pistachio"}),
            ("Raspberry Macaron", 2.5m, "https://images.unsplash.com/photo-1698599620639-d4409e51ad82?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cookie.Id, new[]{"Almond flour", "Sugar", "Egg", "Raspberry"}),
            ("Peanut Butter Cookie", 2.2m, "https://plus.unsplash.com/premium_photo-1699372281288-14a43e77fec2?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", cookie.Id, new[]{"Wheat flour", "Butter", "Sugar", "Egg", "Peanut Butter"}),
            
            ("Lemon Meringue Tart", 5.5m, "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", tart.Id, new[]{"Wheat flour", "Butter", "Sugar", "Egg", "Lemon"}),
            ("Raspberry Tart", 5.8m, "https://images.unsplash.com/photo-1572978841127-8883b88e85c2?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", tart.Id, new[]{"Wheat flour", "Butter", "Sugar", "Raspberry"}),
            ("Apple Tart Tatin", 6.2m, "https://plus.unsplash.com/premium_photo-1694336203192-c9e7f2891b95?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", tart.Id, new[]{"Wheat flour", "Butter", "Sugar", "Apple"}),
            ("Chocolate Hazelnut Tart", 6m, "https://images.unsplash.com/photo-1616031037011-087000171abe?q=80&w=1451&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", tart.Id, new[]{"Wheat flour", "Butter", "Sugar", "Dark chocolate", "Hazelnut"}),
            ("Mixed Fruit Tartlet", 5.5m, "https://images.unsplash.com/photo-1732636592800-581be7a5a818?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", tart.Id, new[]{"Wheat flour", "Butter", "Sugar", "Strawberry", "Raspberry", "Apple"})
        };

        var existingProducts = await db.Products.Include(p => p.Ingredients).ToListAsync();

        foreach(var data in seedData)
        {
            var product = existingProducts.FirstOrDefault(p => p.Name == data.Name);
            if (product == null)
            {
                product = new Product {
                    Name = data.Name,
                    Price = data.Price,
                    Image = data.Image,
                    CategoryId = data.CategoryId,
                    Description = "Delicious " + data.Name,
                    Likes = new Random().Next(15, 345) // Seed random likes
                };
                db.Products.Add(product);
            }
            product.Ingredients.Clear();
            foreach(var iName in data.Ingredients)
            {
                if(ing.ContainsKey(iName))
                    product.Ingredients.Add(ing[iName]);
            }

            if (product.Likes == 0)
            {
                product.Likes = new Random().Next(15, 345);
            }
        }

        await db.SaveChangesAsync();
    }

    private static async Task SeedAdminUserAsync(AppDbContext db)
    {
        if (await db.Users.AnyAsync(u => u.Role == "admin")) return;

        db.Users.Add(new User
        {
            Email = "admin@mipastry.local",
            Username = "admin",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin#12345"),
            CreatedAt = DateTime.UtcNow,
            Role = "admin"
        });

        await db.SaveChangesAsync();
    }

    private static async Task SeedPromotionsAsync(AppDbContext db)
    {
        if (await db.Promotions.AnyAsync()) return;

        db.Promotions.Add(new Promotion
        {
            Code = "WELCOME10",
            Description = "10% off for new customers",
            DiscountPercent = 10m,
            ValidFrom = DateTime.UtcNow.Date,
            ValidUntil = DateTime.UtcNow.Date.AddYears(1),
            IsActive = true
        });

        await db.SaveChangesAsync();
    }
}
