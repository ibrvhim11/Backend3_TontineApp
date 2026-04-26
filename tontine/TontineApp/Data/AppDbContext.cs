using Microsoft.EntityFrameworkCore;
using TontineApp.Models;

namespace TontineApp.Data
{
    public class AppDbContext : DbContext
    {
     public AppDbContext(DbContextOptions<AppDbContext> options) :base(options)
        {
            
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Membre> Membres { get; set; }
        public DbSet<Cotisation> Cotisations { get; set; }
        public DbSet<Paiement> Paiements { get; set; }
    
       protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Cotisation>()
                .Property(c => c.Montant)
                .HasPrecision(18, 2);
                

            modelBuilder.Entity<Paiement>()
                .Property(p => p.Montant)
                .HasPrecision(18, 2);    



            base.OnModelCreating(modelBuilder);
        }
    }
}