using Microsoft.AspNetCore.Mvc;
using TontineApp.Models;
using TontineApp.Data;

namespace TontineApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CotisationsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CotisationsController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
    public IActionResult GetAll() 
    { 
        return Ok(_context.Cotisations.ToList()); 
    } 

    [HttpPost]
    public IActionResult Create( Cotisation cotisation)
    {
        _context.Cotisations.Add(cotisation);
        _context.SaveChanges();
        return Ok(cotisation);   
        
     }
}
}