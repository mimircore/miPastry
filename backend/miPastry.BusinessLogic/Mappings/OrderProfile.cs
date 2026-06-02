using AutoMapper;
using miPastry.Model.Order;
using miPastry.Model.Shared;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class OrderProfile : Profile
{
    public OrderProfile()
    {
        CreateMap<Order, OrderDto>()
            .ForMember(d => d.Items, o => o.MapFrom(s => s.Items))
            .ForMember(d => d.PaymentMethod, o => o.MapFrom(s => s.Payment != null ? s.Payment.Method.ToString().ToLower() : null));

        CreateMap<OrderItem, OrderItemDto>()
            .ForMember(d => d.Product, o => o.MapFrom(s => new IdNameDto
            {
                Id = s.ProductId,
                Name = s.Product != null ? s.Product.Name : string.Empty
            }));
    }
}
