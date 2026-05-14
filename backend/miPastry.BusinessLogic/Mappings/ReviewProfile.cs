using AutoMapper;
using miPastry.Model.Review;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class ReviewProfile : Profile
{
    public ReviewProfile()
    {
        CreateMap<Review, ReviewDto>();
        CreateMap<CreateReviewDto, Review>();
        CreateMap<UpdateReviewDto, Review>();
    }
}
