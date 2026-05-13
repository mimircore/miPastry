using AutoMapper;
using miPastry.Domain;
using miPastry.BusinessLogic.DTOs;

namespace miPastry.BusinessLogic.Mappings;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<User, UserDto>();
        CreateMap<RegisterDto, User>();
        CreateMap<Product, ProductDto>().ReverseMap();
        CreateMap<Order, OrderDto>().ReverseMap();
    }
}
