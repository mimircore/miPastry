using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using miPastry.Domain.Entities;

namespace miPastry.DataAccess.Configurations;

public class ProductConfiguration : IEntityTypeConfiguration<Product>
{
    public void Configure(EntityTypeBuilder<Product> b)
    {
        b.ToTable("Products");
        b.HasKey(p => p.Id);

        b.Property(p => p.Name).IsRequired().HasMaxLength(128);
        b.Property(p => p.Description).HasMaxLength(1024);
        b.Property(p => p.Image).IsRequired().HasMaxLength(512);
        b.Property(p => p.Price).HasColumnType("decimal(10,2)");
        b.Property(p => p.Likes).HasDefaultValue(0);

        b.HasMany(p => p.Ingredients)
            .WithMany(i => i.Products)
            .UsingEntity(j => j.ToTable("ProductIngredients"));

        b.HasMany(p => p.Reviews)
            .WithOne(r => r.Product!)
            .HasForeignKey(r => r.ProductId)
            .OnDelete(DeleteBehavior.Cascade);

        b.HasMany(p => p.OrderItems)
            .WithOne(oi => oi.Product!)
            .HasForeignKey(oi => oi.ProductId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
