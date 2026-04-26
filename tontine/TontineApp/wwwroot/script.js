console.log("loadAll exécuté");

if (!localStorage.getItem("user")) {
    window.location.href = "index.html";
}

function logout(){
    localStorage.removeItem("user");
    window.location.href = "index.html";
}

function loadAll() {

    const filtre = document.getElementById("filtreMois");
    const mois = filtre ? filtre.value : "";

    Promise.all([
        fetch("http://localhost:5053/api/Membres").then(r => r.json()),
        fetch("http://localhost:5053/api/Cotisations").then(r => r.json()),
        fetch("http://localhost:5053/api/Paiements").then(r => r.json())
    ])
    .then(([membres, cotisations, paiements]) => {

        const cotisationsFiltrees = mois
            ? cotisations.filter(c => c.periode === mois)
            : cotisations;

        const idsMois = cotisationsFiltrees.map(c => Number(c.id));

        const paiementsFiltrés = mois
            ? paiements.filter(p => idsMois.includes(Number(p.cotisationId)))
            : paiements;

        document.getElementById("membres").innerText = membres.length;
        document.getElementById("cotisations").innerText = cotisationsFiltrees.length;
        document.getElementById("paiements").innerText = paiementsFiltrés.length;

        document.getElementById("restant").innerText =
            (membres.length * cotisationsFiltrees.length) - paiementsFiltrés.length;

        document.getElementById("tableMembres").innerHTML =
            membres.map(m => {

                const paye = paiements.filter(p =>
                    Number(p.membreId) === Number(m.id)
                ).length;

                const statut = paye === cotisations.length
                    ? "Complet"
                    : "Incomplet";

                return `
                    <tr>
                        <td>${m.name}</td>
                        <td>${m.email}</td>
                        <td>${m.telephone}</td>
                        <td>${statut}</td>
                    </tr>
                `;
            }).join("");

        document.getElementById("tableCotisations").innerHTML =
            cotisationsFiltrees.map(c => `
                <tr>
                    <td>${c.montant}</td>
                    <td>${c.periode}</td>
                </tr>
            `).join("");

        document.getElementById("tablePaiements").innerHTML =
            paiementsFiltrés.map(p => {

                const m = membres.find(x =>
                    Number(x.id) === Number(p.membreId)
                );

                const c = cotisations.find(x =>
                    Number(x.id) === Number(p.cotisationId)
                );

                return `
                    <tr>
                        <td>${m?.name || ""}</td>
                        <td>${c?.periode || ""}</td>
                        <td>${p.montant}</td>
                        <td>${new Date(p.datePaiement).toLocaleDateString()}</td>
                        <td>Payé</td>
                    </tr>
                `;
            }).join("");

    })
    .catch(err => console.error("Erreur API :", err));
}

// CRUD MEMBRE
function addMembre() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const telephone = document.getElementById("telephone").value.trim();

    if (!name || !email || !telephone) {
        alert("Tous les champs sont obligatoires");
        return;
    }

    fetch("http://localhost:5053/api/Membres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, telephone })
    })
    .then(() => {
        loadAll();
    });
}

// CRUD COTISATION
function addCotisation() {
    const montant = document.getElementById("montant").value.trim();
    const periode = document.getElementById("periode").value.trim();

    if (!montant || !periode) {
        alert("Champs obligatoires");
        return;
    }

    fetch("http://localhost:5053/api/Cotisations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ montant, periode })
    })
    .then(() => {
        loadAll();
    });
}

// CRUD PAIEMENT
function addPaiement() {
    const membreId = document.getElementById("membreId").value;
    const cotisationId = document.getElementById("cotisationId").value;
    const montant = document.getElementById("montantPay").value;

    if (!membreId || !cotisationId || !montant) {
        alert("Champs obligatoires");
        return;
    }

    fetch("http://localhost:5053/api/Paiements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            membreId: Number(membreId),
            cotisationId: Number(cotisationId),
            montant: Number(montant),
            datePaiement: new Date().toISOString()
        })
    })
    .then(() => {
        loadAll();
    });
}

// INIT PROPRE
document.addEventListener("DOMContentLoaded", loadAll);