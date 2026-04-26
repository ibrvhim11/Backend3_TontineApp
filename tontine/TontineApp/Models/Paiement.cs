using System;
namespace TontineApp.Models
{
    public class Paiement
    {
        public int Id { get; set; }
        public int MembreId { get; set; }
        public int CotisationId { get; set; }
        public decimal Montant { get; set; }
        public DateTime DatePaiement { get; set; }

    }
}    