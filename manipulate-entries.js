function filterEntries(obj, callback) {
  const entries = Object.entries(obj);
  const filtered = entries.filter(([k, v]) => callback([k, v]));
  return Object.fromEntries(filtered);
}

function mapEntries(obj, callback) {
  const entries = Object.entries(obj);
  const mapped = entries.map(([k, v]) => callback([k, v]));
  return Object.fromEntries(mapped);
}

function reduceEntries(obj, callback, initial) {
  const entries = Object.entries(obj);
  return entries.reduce((acc, [k, v]) => callback(acc, [k, v]), initial);
}

function totalCalories(cart) {
  const total = reduceEntries(cart, (sum, [item, grams]) => {
    const calPer100 = nutritionDB[item]?.calories || 0;
    return sum + (calPer100 * grams) / 100;
  }, 0);
  return Math.round(total * 10) / 10; 
}

function lowCarbs(cart) {
  return filterEntries(cart, ([item, grams]) => {
    const carbsPer100 = nutritionDB[item]?.carbs || 0;
    return (carbsPer100 * grams) / 100 < 50;
  });
}

function cartTotal(cart) {
  return mapEntries(cart, ([item, grams]) => {
    const nutrition = nutritionDB[item] || {};
    const scaled = {};
    for (const [key, value] of Object.entries(nutrition)) {
      scaled[key] = Math.round((value * grams / 100) * 1000) / 1000;
    }
    return [item, scaled];
  });
}