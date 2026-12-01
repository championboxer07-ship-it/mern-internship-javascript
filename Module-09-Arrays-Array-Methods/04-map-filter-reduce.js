// Module 9: Map, Filter and Reduce

const prices = [250, 800, 120, 560];

// Add 18% tax
const withTax = prices.map(p => +(p * 1.18).toFixed(2));

// Find prices above 500
const costly = prices.filter(p => p > 500);

// Calculate total
const total = prices.reduce((sum, p) => sum + p, 0);

console.log("Prices with Tax:", withTax);
console.log("Costly Products:", costly);
console.log("Total:", total);