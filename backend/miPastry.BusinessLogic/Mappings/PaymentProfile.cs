using AutoMapper;
using miPastry.Model.Payment;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class PaymentProfile : Profile
{
    public PaymentProfile()
    {
        CreateMap<Payment, PaymentDto>();
        CreateMap<CreatePaymentDto, Payment>();
        CreateMap<UpdatePaymentDto, Payment>();
    }
}
