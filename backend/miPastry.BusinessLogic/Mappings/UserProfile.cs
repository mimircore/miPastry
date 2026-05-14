using AutoMapper;
using miPastry.Model.User;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class UserProfile : Profile
{
    public UserProfile()
    {
        CreateMap<User, UserDto>();
        CreateMap<CreateUserDto, User>()
            .ForMember(d => d.PasswordHash, o => o.Ignore());
        CreateMap<UpdateUserDto, User>();
    }
}
