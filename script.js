let bagCount = 0;
let bagTotal = 0;

// Function 1: Filter watches by brand (All / Tissot / Rado)
function filterWatches(brand, btn) {
  const cards = document.querySelectorAll('#watchGrid .card');
  const buttons = document.querySelectorAll('.filter-btn');

  buttons.forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  cards.forEach((card) => {
    const show = brand === 'all' || card.dataset.brand === brand;
    card.classList.toggle('hidden', !show);
  });
}

// Function 2: Add selected watch to bag and update PKR total
function addToBag(price, watchName) {
  bagCount += 1;
  bagTotal += price;

  document.getElementById('cartSummary').textContent =
    `Bag (${bagCount}) · PKR ${bagTotal.toLocaleString('en-PK')}`;
  document.getElementById('statusMessage').textContent = `Added ${watchName} to bag`;
}