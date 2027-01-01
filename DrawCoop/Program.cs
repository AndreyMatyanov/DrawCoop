using DrawCoop.Data;
using DrawCoop.DTOs;
using DrawCoop.Exceptions;
using DrawCoop.Hubs;
using DrawCoop.Services;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));
});
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<IBoardService, BoardService>();
builder.Services.AddScoped<IBoardStateService, BoardStateService>();
builder.Services.AddScoped<ISnapshotService, SnapshotService>();
builder.Services.AddScoped<IBoardActionService, BoardActionService>();
builder.Services.AddScoped<IBoardActionRecorder, BoardActionRecorder>();
builder.Services.AddSingleton<BoardConnectionRegistry>();
builder.Services.AddSingleton<BoardLockRegistry>();
builder.Services.AddExceptionHandler<ExceptionHandler>();
builder.Services.AddProblemDetails();
builder.Services.AddSignalR(options =>
{
    options.AddFilter<HubExceptionFilter>();
});
builder.Services.AddValidation();

var app = builder.Build();
app.UseExceptionHandler();
app.MapHub<BoardHub>("/hubs/board");

var boardsGroup = app.MapGroup("/api/boards");
var userGroup = app.MapGroup("/api/users");


userGroup.MapPut("/", async (UserInfoRequest request, IUserService userService) =>
{
    await userService.CreateOrUpdateUserAsync(request);
    return Results.Ok();
});

boardsGroup.MapGet("/", async (IBoardService boardService) =>
{
    var boards = await boardService.GetBoardsAsync();
    return Results.Ok(boards);
});

boardsGroup.MapGet("/{id:guid}", async (Guid id, IBoardService boardService) =>
{
    var board = await boardService.GetBoardByIdAsync(id);
    return Results.Ok(board);
})
    .WithName("GetBoardById");

boardsGroup.MapPost("/", async (CreateBoardRequest request, IBoardService boardService) =>
{
    var createdBoard = await boardService.CreateBoardAsync(request);
    return Results.CreatedAtRoute(
        routeName: "GetBoardById",
        routeValues: new { id = createdBoard.Id },
        value: createdBoard
        );
});

app.Run();
