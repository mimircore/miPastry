using AutoMapper;
using miPastry.Model.Promotion;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class PromotionProfile : Profile
{
    public PromotionProfile()
    {
        CreateMap<Promotion, PromotionDto>();
        CreateMap<CreatePromotionDto, Promotion>();
        CreateMap<UpdatePromotionDto, Promotion>();
    }
}
