// Fonction pour recalculer le total
function updateTotal() {
  let total = 0;
  document.querySelectorAll('.item').forEach(item => {
    let price = parseFloat(item.querySelector('.price').dataset.price);
    let quantity = parseInt(item.querySelector('.quantity').textContent);
    total += price * quantity;
  });
  document.getElementById('total').textContent = total;
}

// Gestion des boutons + et -
document.querySelectorAll('.plus').forEach(btn => {
  btn.addEventListener('click', () => {
    let quantityEl = btn.previousElementSibling;
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });
});

document.querySelectorAll('.minus').forEach(btn => {
  btn.addEventListener('click', () => {
    let quantityEl = btn.nextElementSibling;
    let qty = parseInt(quantityEl.textContent);
    if (qty > 1) {
      quantityEl.textContent = qty - 1;
      updateTotal();
    }
  });
});

// Gestion du bouton supprimer
document.querySelectorAll('.remove').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.parentElement.remove();
    updateTotal();
  });
});

// Gestion du bouton like
document.querySelectorAll('.like').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('liked');
  });
});

// Initialisation du total au chargement
updateTotal();
