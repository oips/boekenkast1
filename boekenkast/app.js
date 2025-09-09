// app.js

// OOP-class voor een boek
class Boek {
  constructor(titel, auteur, genre, plek) {
    this.titel = titel;
    this.auteur = auteur;
    this.genre = genre;
    this.plek = plek;
  }
}

// Formulier: nieuw boek toevoegen
document.getElementById('boekForm').addEventListener('submit', async function(e) {
  e.preventDefault();

  // Haal formulierwaarden op
  const boek = new Boek(
    document.getElementById('titel').value,
    document.getElementById('auteur').value,
    document.getElementById('genre').value,
    document.getElementById('plek').value
  );

  try {
    // Verstuur naar backend (relatief pad!)
    const response = await fetch('api/add-book.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(boek)
    });

    const data = await response.json();
    alert(data.message);

    // Formulier resetten
    document.getElementById('boekForm').reset();

    // Boekenkast opnieuw laden
    loadBoeken();
  } catch (error) {
    console.error("Fout bij toevoegen boek:", error);
  }
});

// --------------------------------------------------
// Boekenkast tonen
async function loadBoeken() {
  try {
    const response = await fetch('api/get-book.php');
    const boeken = await response.json();

    const boekenkast = document.getElementById('boekenkast');
    boekenkast.innerHTML = "";

    boeken.forEach(boek => {
      const item = document.createElement('div');
      item.classList.add('card', 'mb-3');
      item.innerHTML = `
        <div class="card-body d-flex justify-content-between align-items-center">
          <div>
            <h5 class="card-title mb-1">${boek.titel}</h5>
            <p class="mb-1"><strong>Auteur:</strong> ${boek.auteur}</p>
            <p class="mb-1"><strong>Genre:</strong> ${boek.genre || '-'}</p>
            <p class="mb-0"><strong>Plek:</strong> ${boek.plek || '-'}</p>
          </div>
          <button class="btn btn-danger btn-sm delete-btn" data-id="${boek.id}">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      `;
      boekenkast.appendChild(item);
    });

    // Event listeners voor delete knoppen
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = e.target.closest('button').dataset.id;
        if (confirm("Weet je zeker dat je dit boek wilt verwijderen?")) {
          await deleteBoek(id);
          loadBoeken(); // refresh lijst
        }
      });
    });
  } catch (error) {
    console.error("Fout bij laden boeken:", error);
  }
}

// --------------------------------------------------
// Boek verwijderen
async function deleteBoek(id) {
  try {
    const response = await fetch('api/delete-book.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ id })
    });

    const data = await response.json();
    alert(data.message);
  } catch (error) {
    console.error("Fout bij verwijderen boek:", error);
  }
}

// --------------------------------------------------
// Bij het laden van de pagina boeken tonen
window.addEventListener('DOMContentLoaded', loadBoeken);
