using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using miPastry.Domain.Entities;

namespace miPastry.DataAccess.Configurations;

public class AddressConfiguration : IEntityTypeConfiguration<Address>
{
    public void Configure(EntityTypeBuilder<Address> b)
    {
        b.ToTable("Addresses");
        b.HasKey(a => a.Id);

        b.Property(a => a.Street).IsRequired().HasMaxLength(256);
        b.Property(a => a.City).IsRequired().HasMaxLength(128);
        b.Property(a => a.PostalCode).IsRequired().HasMaxLength(32);
        b.Property(a => a.Country).IsRequired().HasMaxLength(64);
    }
}
