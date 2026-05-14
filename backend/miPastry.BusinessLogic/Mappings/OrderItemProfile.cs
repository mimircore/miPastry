using AutoMapper;
using miPastry.Model.Order;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class OrderItemProfile : Profile
{
    public OrderItemProfile()
    {
        CreateMap<CreateOrderItemDto, OrderItem>();
    }
}
