using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Promotion;

public class CreatePromotionDto
{
    [Required, MaxLength(32)] public string Code { get; set; } = string.Empty;
    [MaxLength(512)] public string? Description { get; set; }

    [Range(0, 100)] public decimal DiscountPercent { get; set; }

    [Required] public DateTime ValidFrom { get; set; }
    [Required] public DateTime ValidUntil { get; set; }

    public bool IsActive { get; set; } = true;
}
