using DrawCoop.Data;
using DrawCoop.Data.Models;
using DrawCoop.DTOs;
using Microsoft.EntityFrameworkCore;

namespace DrawCoop.Services
{
    public class UserService : IUserService
    {
        private readonly AppDbContext context;

        public UserService(AppDbContext context)
        {
            this.context = context;
        }

        public async Task CreateOrUpdateUserAsync(UserInfoRequest request)
        {
            var user = await GetUserByIdAsync(request.Id);
            if (user == null)
            {
                CreateUser(request);
            }
            else if (user.Name != request.Name)
            {
                UpdateUser(user, request.Name);
            }

            await context.SaveChangesAsync();
        }

        public async Task<bool> IsUserExistAsync(Guid id)
        {
            return await context.Users.AnyAsync(u => u.Id == id);
        }

        private async Task<User?> GetUserByIdAsync(Guid id)
        {
            return await context.Users.FirstOrDefaultAsync(u => u.Id == id);
        }

        private void CreateUser(UserInfoRequest request)
        {
            var user = new User { Id = request.Id, Name = request.Name };
            context.Users.Add(user);
        }

        private void UpdateUser(User user, string name)
        {
            user.Name = name;
        }
    }
}
