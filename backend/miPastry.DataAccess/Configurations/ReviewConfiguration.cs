using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using miPastry.Domain.Entities;

namespace miPastry.DataAccess.Configurations;

public class ReviewConfiguration : IEntityTypeConfiguration<Review>
{
    public void Configure(EntityTypeBuilder<Review> b)
    {
        b.ToTable("Reviews");
        b.HasKey(r => r.Id);

        b.Property(r => r.Rating).IsRequired();
        b.Property(r => r.Comment).HasMaxLength(2000);
        b.Property(r => r.CreatedAt).IsRequired();

        b.ToTable(t => t.HasCheckConstraint(
            "CK_Review_Rating", "[Rating] BETWEEN 1 AND 5"));
    }
}
