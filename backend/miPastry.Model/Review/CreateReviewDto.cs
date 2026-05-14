using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Review;

public class CreateReviewDto
{
    [Required] public int UserId { get; set; }
    [Required] public int ProductId { get; set; }

    [Range(1, 5)] public int Rating { get; set; }
    [MaxLength(2000)] public string? Comment { get; set; }
}
