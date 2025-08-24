using Microsoft.AspNetCore.Mvc;
using System.Net.Http;
using System.Threading.Tasks;

namespace KabaddiSenior72.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GoogleDriveProxyController(HttpClient httpClient) : Controller
    {
        private readonly HttpClient _httpClient = httpClient;

        [HttpGet("{fileId}")]
        public async Task<IActionResult> GetFile(string fileId)
        {
            string apiKey = "03dc727d61af3574e265d6345ab82f4a48367f5e"; // 🔑 replace with your real Google API key
            string driveUrl = $"https://drive.google.com/uc?export=download&id={fileId}&key={apiKey}";

            try
            {
                var response = await _httpClient.GetAsync(driveUrl);

                if (!response.IsSuccessStatusCode)
                {
                    return BadRequest($"Google Drive error: {response.StatusCode}");
                }

                var contentType = response.Content.Headers.ContentType?.ToString() ?? "application/octet-stream";
                var fileBytes = await response.Content.ReadAsByteArrayAsync();

                Response.Headers.Append("Access-Control-Allow-Origin", "*"); // ✅ Allow CORS
                return File(fileBytes, contentType);
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, $"Error: {ex.Message}");
            }
        }
    }
}
