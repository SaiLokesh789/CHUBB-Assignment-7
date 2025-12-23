using Microsoft.AspNetCore.Mvc;
using ProductManagementAPI.Models.DTOs;
using ProductManagementAPI.Services;

namespace ProductManagementAPI.Controllers
{
  [ApiController]
  [Route("api/[controller]")]
  public class AuthController : ControllerBase
  {
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
      _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto registerDto)
    {
      if (!ModelState.IsValid)
      {
        return BadRequest(new { message = "Invalid registration data." });
      }

      var result = await _authService.Register(registerDto);

      if (result == null)
      {
        return Conflict(new { message = "Username or email already exists." });
      }

      return Ok(result);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto loginDto)
    {
      if (!ModelState.IsValid)
      {
        return BadRequest(new { message = "Invalid login data." });
      }

      var result = await _authService.Login(loginDto);

      if (result == null)
      {
        return Unauthorized(new { message = "Invalid username or password." });
      }

      return Ok(result);
    }
  }
}
