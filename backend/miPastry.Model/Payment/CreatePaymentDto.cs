using System.ComponentModel.DataAnnotations;
using miPastry.Domain.Enums;

namespace miPastry.Model.Payment;

public class CreatePaymentDto
{
    [Required] public int OrderId { get; set; }
    [Required] public PaymentMethod Method { get; set; }
    [Range(0, 1_000_000)] public decimal Amount { get; set; }
}
