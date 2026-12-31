using System.ComponentModel.DataAnnotations;

namespace DrawCoop.DTOs.Validation
{
    public class RequiredGuidAttribute : ValidationAttribute
    {
        protected override ValidationResult? IsValid(object? value, ValidationContext context)
        {
            if (value is Guid guidValue && guidValue == Guid.Empty)
                return new ValidationResult(ErrorMessage ?? "Guid must not consist solely of zeros");

            return ValidationResult.Success;
        }
    }
}
