using Microsoft.AspNetCore.Mvc;
using TontineApp.Models;
using TontineApp.Data;

namespace TontineApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MembresController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MembresController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
    public IActionResult GetAll() 
    { 
        return Ok(_context.Membres.ToList()); 
    } 

    [HttpPost]
    public IActionResult Create( Membre membre)
    {
        _context.Membres.Add(membre);
        _context.SaveChanges();
        return Ok(membre);   
        
     }
}
}