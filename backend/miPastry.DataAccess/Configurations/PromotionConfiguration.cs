using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using miPastry.Domain.Entities;

namespace miPastry.DataAccess.Configurations;

public class PromotionConfiguration : IEntityTypeConfiguration<Promotion>
{
    public void Configure(EntityTypeBuilder<Promotion> b)
    {
        b.ToTable("Promotions");
        b.HasKey(p => p.Id);

        b.Property(p => p.Code).IsRequired().HasMaxLength(32);
        b.HasIndex(p => p.Code).IsUnique();

        b.Property(p => p.Description).HasMaxLength(512);
        b.Property(p => p.DiscountPercent).HasColumnType("decimal(5,2)");

        b.Property(p => p.ValidFrom).IsRequired();
        b.Property(p => p.ValidUntil).IsRequired();
    }
}
