using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using miPastry.Domain.Entities;

namespace miPastry.DataAccess.Configurations;

public class IngredientConfiguration : IEntityTypeConfiguration<Ingredient>
{
    public void Configure(EntityTypeBuilder<Ingredient> b)
    {
        b.ToTable("Ingredients");
        b.HasKey(i => i.Id);

        b.Property(i => i.Name).IsRequired().HasMaxLength(128);
        b.HasIndex(i => i.Name).IsUnique();
    }
}
