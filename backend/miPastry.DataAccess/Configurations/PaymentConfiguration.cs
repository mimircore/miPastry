using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using miPastry.Domain.Entities;

namespace miPastry.DataAccess.Configurations;

public class PaymentConfiguration : IEntityTypeConfiguration<Payment>
{
    public void Configure(EntityTypeBuilder<Payment> b)
    {
        b.ToTable("Payments");
        b.HasKey(p => p.Id);

        b.Property(p => p.Method).HasConversion<int>();
        b.Property(p => p.Amount).HasColumnType("decimal(10,2)");
        b.Property(p => p.PaidAt).IsRequired();

        b.HasIndex(p => p.OrderId).IsUnique();
    }
}
