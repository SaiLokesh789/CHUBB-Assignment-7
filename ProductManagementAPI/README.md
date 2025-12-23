# Product Management API - ASP.NET Core Web API

A RESTful API for managing products with JWT authentication and SQL Server database.

## Features

- **JWT Authentication**: Secure login and registration
- **CRUD Operations**: Complete product management (Create, Read, Update, Delete)
- **SQL Server Database**: Persistent data storage
- **Swagger UI**: API documentation and testing interface
- **CORS Enabled**: Ready for Angular frontend integration

## Technologies

- ASP.NET Core 8.0
- Entity Framework Core
- SQL Server
- JWT Bearer Authentication
- Swagger/OpenAPI

## Prerequisites

- .NET 8.0 SDK or later
- SQL Server (LocalDB, Express, or Full Edition)
- Visual Studio 2022 or VS Code (optional)

## Database Setup

1. **Update Connection String** (if needed):
   Edit `appsettings.json` and update the connection string to match your SQL Server instance:

   ```json
   "ConnectionStrings": {
     "DefaultConnection": "Server=localhost;Database=ProductManagementDB;Trusted_Connection=True;TrustServerCertificate=True;"
   }
   ```

2. **Create Database**:

   ```bash
   cd ProductManagementAPI
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```

   If `dotnet ef` is not installed:

   ```bash
   dotnet tool install --global dotnet-ef
   ```

## Running the API

1. **Restore Dependencies**:

   ```bash
   cd ProductManagementAPI
   dotnet restore
   ```

2. **Run the Application**:

   ```bash
   dotnet run
   ```

   The API will start at:

   - HTTPS: `https://localhost:5001`
   - HTTP: `http://localhost:5000`

3. **Access Swagger UI**:
   Open your browser and navigate to: `https://localhost:5001/swagger`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token

### Products (Requires Authentication)

- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create a new product
- `PUT /api/products/{id}` - Update a product
- `DELETE /api/products/{id}` - Delete a product

## Product Model

```json
{
  "id": 0,
  "name": "string",
  "description": "string",
  "price": 0,
  "quantity": 0,
  "category": "string",
  "isActive": true,
  "createdDate": "2025-12-22T00:00:00Z"
}
```

## Authentication Flow

1. **Register**: Send POST request to `/api/auth/register` with username, email, and password
2. **Login**: Send POST request to `/api/auth/login` with username and password
3. **Receive Token**: API returns JWT token
4. **Use Token**: Include token in Authorization header: `Bearer {token}`

## Testing with Swagger

1. Navigate to Swagger UI
2. Click "Authorize" button
3. Enter: `Bearer {your-token-here}`
4. Now you can test protected endpoints

## Project Structure

```
ProductManagementAPI/
├── Controllers/
│   ├── AuthController.cs
│   └── ProductsController.cs
├── Data/
│   └── ApplicationDbContext.cs
├── Models/
│   ├── Product.cs
│   ├── User.cs
│   └── DTOs/
│       ├── RegisterDto.cs
│       ├── LoginDto.cs
│       └── AuthResponseDto.cs
├── Services/
│   ├── IAuthService.cs
│   └── AuthService.cs
├── Program.cs
└── appsettings.json
```

## Security Notes

- The JWT secret key in `appsettings.json` should be changed in production
- Password hashing uses SHA256 (consider using BCrypt for production)
- HTTPS is recommended for production deployments
- Keep sensitive configuration in environment variables or Azure Key Vault

## Troubleshooting

### Database Connection Issues

- Ensure SQL Server is running
- Verify connection string is correct
- Check firewall settings

### Migration Errors

- Delete `Migrations` folder and recreate: `dotnet ef migrations add InitialCreate`
- Ensure no database exists: Drop it and run `dotnet ef database update` again

### Port Already in Use

- Change port in `Properties/launchSettings.json` or use different ports

## License

This project is for educational purposes.
