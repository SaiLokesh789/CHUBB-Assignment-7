using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;
using ProductManagementAPI.Data;
using ProductManagementAPI.Models;
using ProductManagementAPI.Models.DTOs;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace ProductManagementAPI.Services
{
  public class AuthService : IAuthService
  {
    private readonly ApplicationDbContext _context;
    private readonly IConfiguration _configuration;
    private readonly IPasswordHasher<User> _passwordHasher;

    public AuthService(
        ApplicationDbContext context,
        IConfiguration configuration,
        IPasswordHasher<User> passwordHasher)
    {
      _context = context;
      _configuration = configuration;
      _passwordHasher = passwordHasher;
    }

    public async Task<AuthResponseDto?> Register(RegisterDto registerDto)
    {
      // Check if username or email already exists
      var exists = await _context.Users.AnyAsync(u =>
        u.Username == registerDto.Username || u.Email == registerDto.Email);

      if (exists)
        return null;

      var user = new User
      {
        Username = registerDto.Username,
        Email = registerDto.Email,
        CreatedDate = DateTime.UtcNow
      };

      // Secure password hashing
      user.PasswordHash = _passwordHasher.HashPassword(user, registerDto.Password);

      _context.Users.Add(user);
      await _context.SaveChangesAsync();

      var token = GenerateJwtToken(user);

      return new AuthResponseDto
      {
        Token = token,
        Username = user.Username,
        Email = user.Email
      };
    }

    public async Task<AuthResponseDto?> Login(LoginDto loginDto)
    {
      var user = await _context.Users
        .FirstOrDefaultAsync(u => u.Username == loginDto.Username);

      if (user == null)
        return null;

      var result = _passwordHasher.VerifyHashedPassword(
        user,
        user.PasswordHash,
        loginDto.Password);

      if (result == PasswordVerificationResult.Failed)
        return null;

      var token = GenerateJwtToken(user);

      return new AuthResponseDto
      {
        Token = token,
        Username = user.Username,
        Email = user.Email
      };
    }

    private string GenerateJwtToken(User user)
    {
      var key = _configuration["Jwt:Key"]
        ?? throw new InvalidOperationException("JWT Key not configured");

      var issuer = _configuration["Jwt:Issuer"]
        ?? throw new InvalidOperationException("JWT Issuer not configured");

      var audience = _configuration["Jwt:Audience"]
        ?? throw new InvalidOperationException("JWT Audience not configured");

      var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key));
      var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

      var claims = new[]
      {
        new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
        new Claim(ClaimTypes.Name, user.Username),
        new Claim(ClaimTypes.Email, user.Email),
        new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
      };

      var token = new JwtSecurityToken(
        issuer: issuer,
        audience: audience,
        claims: claims,
        expires: DateTime.UtcNow.AddHours(24),
        signingCredentials: credentials
      );

      return new JwtSecurityTokenHandler().WriteToken(token);
    }
  }
}
