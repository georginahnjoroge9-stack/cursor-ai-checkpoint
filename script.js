// Reusable Card function
function Card(title, price, features) {
  const card = document.createElement('div');
  card.className = 'pricing';

  card.innerHTML = `
    <h2 class="title">${title}</h2>
    <p class="price">${price}</p>
    <ul class="features">
      ${features.map(f => `<li>${f}</li>`).join('')}
    </ul>
    <button class="btn">Start Trial</button>
  `;

  return card;
}

// Example usage
const container = document.getElementById('cards-container');

const plans = [
  { title: "Basic Plan", price: "$9.99 /month", features: ["1 GB Storage", "Basic Support", "All Core Features"] },
  { title: "Pro Plan", price: "$19.99 /month", features: ["10 GB Storage", "Priority Support", "Advanced Features"] },
  { title: "Enterprise Plan", price: "$49.99 /month", features: ["100 GB Storage", "24/7 Support", "All Features"] }
];

plans.forEach(plan => container.appendChild(Card(plan.title, plan.price, plan.features)));
