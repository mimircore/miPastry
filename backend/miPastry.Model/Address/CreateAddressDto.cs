using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Address;

public class CreateAddressDto
{
    [Required] public int UserId { get; set; }
    [Required, MaxLength(256)] public string Street { get; set; } = string.Empty;
    [Required, MaxLength(128)] public string City { get; set; } = string.Empty;
    [Required, MaxLength(32)] public string PostalCode { get; set; } = string.Empty;
    [Required, MaxLength(64)] public string Country { get; set; } = string.Empty;
    public bool IsDefault { get; set; }
}
