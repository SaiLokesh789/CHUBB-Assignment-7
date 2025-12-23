using ProductManagementAPI.Models.DTOs;

namespace ProductManagementAPI.Services
{
  public interface IAuthService
  {
    Task<AuthResponseDto?> Register(RegisterDto registerDto);
    Task<AuthResponseDto?> Login(LoginDto loginDto);
  }
}
