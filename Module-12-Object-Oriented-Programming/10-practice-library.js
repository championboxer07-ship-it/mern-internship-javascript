class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }

    displayBook() {
        console.log("Title:", this.title);
        console.log("Author:", this.author);
    }
}

const book1 = new Book("JavaScript Basics", "John");

book1.displayBook();