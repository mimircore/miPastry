using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using miPastry.DataAccess.Data;

namespace miPastry.DataAccess.Extensions;

public static class DatabaseExtensions
{
    public static async Task MigrateAndSeedAsync(this IServiceProvider services)
    {
        using var scope = services.CreateScope();
        var sp = scope.ServiceProvider;
        var logger = sp.GetRequiredService<ILoggerFactory>().CreateLogger("Database");

        try
        {
            var db = sp.GetRequiredService<AppDbContext>();

            logger.LogInformation("Applying pending EF Core migrations...");
            await db.Database.MigrateAsync();

            logger.LogInformation("Seeding initial data...");
            await DbInitializer.SeedAsync(db);

            logger.LogInformation("Database is ready.");
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "An error occurred while initializing the database.");
            throw;
        }
    }
}
