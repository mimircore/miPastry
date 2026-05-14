using AutoMapper;
using miPastry.Model.Address;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class AddressProfile : Profile
{
    public AddressProfile()
    {
        CreateMap<Address, AddressDto>();
        CreateMap<CreateAddressDto, Address>();
        CreateMap<UpdateAddressDto, Address>();
    }
}
