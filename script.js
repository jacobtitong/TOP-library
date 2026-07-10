const myLibrary = [];

const addBookButton = document.querySelector("#add-book-button");
const dialog = document.querySelector("dialog");
const dialogForm = document.querySelector("form[action='dialog']");
const dialogCancelButton = document.querySelector(".cancel-button");

addBookButton.addEventListener("click", (e) => dialog.showModal());
dialogCancelButton.addEventListener("click", () => dialog.close("cancel"));

function Book(title, author, pages, read, id) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }

  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
  this.id = id;
}

Book.prototype.info = function () {
  return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "has been read" : "not read yet"}`;
};

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read, crypto.randomUUID());
  myLibrary.push(newBook);
}

/* TEST
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
console.table(myLibrary);
*/
