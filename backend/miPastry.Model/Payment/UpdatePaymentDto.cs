using System.ComponentModel.DataAnnotations;
using miPastry.Domain.Enums;

namespace miPastry.Model.Payment;

public class UpdatePaymentDto
{
    [Required] public PaymentMethod Method { get; set; }
    [Range(0, 1_000_000)] public decimal Amount { get; set; }
}
