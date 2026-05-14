using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Review;

public class UpdateReviewDto
{
    [Range(1, 5)] public int Rating { get; set; }
    [MaxLength(2000)] public string? Comment { get; set; }
}
