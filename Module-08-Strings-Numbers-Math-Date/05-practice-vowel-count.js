// Practice: Count Vowels

function countVowels(sentence) {
    const vowels = "aeiou";
    let count = 0;

    for (let char of sentence.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }

    return count;
}

const sentence = "JavaScript is interesting";

console.log("Sentence:", sentence);
console.log("Vowel Count:", countVowels(sentence));