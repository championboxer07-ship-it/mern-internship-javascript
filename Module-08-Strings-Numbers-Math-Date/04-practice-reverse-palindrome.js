// Practice: Reverse String and Check Palindrome

function reverseString(text) {
    return text.split("").reverse().join("");
}

function isPalindrome(text) {
    const clean = text.toLowerCase();
    return clean === reverseString(clean);
}

console.log("Reversed:", reverseString("intern"));
console.log("Madam:", isPalindrome("Madam"));
console.log("React:", isPalindrome("React"));