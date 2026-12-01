function countVowels(text) {
    const matches = text.match(/[aeiou]/gi);

    return matches ? matches.length : 0;
}

console.log(countVowels("JavaScript Programming"));