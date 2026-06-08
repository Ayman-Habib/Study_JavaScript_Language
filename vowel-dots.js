const vowels = /[aeiouAEIOU]/; 

function vowelDots(str) {
  const globalVowels = new RegExp(vowels.source, 'g');
  return str.replace(globalVowels, match => match + '.');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { vowelDots, vowels };
}