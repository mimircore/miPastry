using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using miPastry.Domain.Entities;

namespace miPastry.DataAccess.Configurations;

public class OrderItemConfiguration : IEntityTypeConfiguration<OrderItem>
{
    public void Configure(EntityTypeBuilder<OrderItem> b)
    {
        b.ToTable("OrderItems");
        b.HasKey(i => i.Id);

        b.Property(i => i.Quantity).IsRequired();
        b.Property(i => i.UnitPrice).HasColumnType("decimal(10,2)");
    }
}
