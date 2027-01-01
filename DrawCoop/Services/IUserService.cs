using DrawCoop.Data.Models;
using DrawCoop.DTOs;

namespace DrawCoop.Services
{
    public interface IUserService
    {
        public Task CreateOrUpdateUserAsync(UserInfoRequest user);
        public Task<bool> IsUserExistAsync(Guid id);
        public Task<string> GetUserNameByIdAsync(Guid id);
    }
}
