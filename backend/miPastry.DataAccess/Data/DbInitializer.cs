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
        if (await db.Ingredients.AnyAsync()) return;

        db.Ingredients.AddRange(
            new Ingredient { Name = "Wheat flour", IsAllergen = true },
            new Ingredient { Name = "Butter", IsAllergen = true },
            new Ingredient { Name = "Sugar", IsAllergen = false },
            new Ingredient { Name = "Egg", IsAllergen = true },
            new Ingredient { Name = "Dark chocolate", IsAllergen = false },
            new Ingredient { Name = "Strawberry", IsAllergen = false },
            new Ingredient { Name = "Almond flour", IsAllergen = true });

        await db.SaveChangesAsync();
    }

    private static async Task SeedProductsAsync(AppDbContext db)
    {
        if (await db.Products.AnyAsync()) return;

        var pastry = await db.Categories.FirstAsync(c => c.Name == "Pastry");
        var tart = await db.Categories.FirstAsync(c => c.Name == "Tart");
        var cookie = await db.Categories.FirstAsync(c => c.Name == "Cookie");

        var flour = await db.Ingredients.FirstAsync(i => i.Name == "Wheat flour");
        var butter = await db.Ingredients.FirstAsync(i => i.Name == "Butter");
        var chocolate = await db.Ingredients.FirstAsync(i => i.Name == "Dark chocolate");
        var strawberry = await db.Ingredients.FirstAsync(i => i.Name == "Strawberry");
        var almond = await db.Ingredients.FirstAsync(i => i.Name == "Almond flour");

        db.Products.AddRange(
            new Product
            {
                Name = "Croissant",
                Description = "Buttery, flaky, and authentically French.",
                Price = 2.50m,
                Image = "/images/croissant.jpg",
                CategoryId = pastry.Id,
                Ingredients = { flour, butter }
            },
            new Product
            {
                Name = "Chocolate Eclair",
                Description = "Choux pastry filled with chocolate cream.",
                Price = 3.20m,
                Image = "/images/eclair.jpg",
                CategoryId = pastry.Id,
                Ingredients = { flour, butter, chocolate }
            },
            new Product
            {
                Name = "Strawberry Tart",
                Description = "Crisp shortcrust topped with fresh strawberries.",
                Price = 4.00m,
                Image = "/images/strawberry-tart.jpg",
                CategoryId = tart.Id,
                Ingredients = { flour, butter, strawberry }
            },
            new Product
            {
                Name = "Macaron Set",
                Description = "Six assorted macarons.",
                Price = 6.50m,
                Image = "/images/macarons.jpg",
                CategoryId = cookie.Id,
                Ingredients = { almond }
            });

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
