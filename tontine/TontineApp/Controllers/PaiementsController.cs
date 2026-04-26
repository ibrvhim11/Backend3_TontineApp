using Microsoft.AspNetCore.Mvc;
using TontineApp.Models;
using TontineApp.Data;

namespace TontineApp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaiementsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PaiementsController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
    public IActionResult GetAll() 
    { 
        return Ok(_context.Paiements.ToList()); 
    } 

    [HttpPost]
    public IActionResult Create( Paiement paiement)
    {
        _context.Paiements.Add(paiement);
        _context.SaveChanges();
        return Ok(paiement);   
        
     }
     }
     }