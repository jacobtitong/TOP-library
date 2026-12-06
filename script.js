let myLibrary = [];

const addBookButton = document.querySelector("#add-book-button");
const dialog = document.querySelector("dialog");
const dialogForm = document.querySelector("form[method='dialog']");
const dialogCancelButton = document.querySelector(".cancel-button");
const dialogSubmitButton = document.querySelector("#submit-button");

const bookList = document.querySelector(".booklist");

// Dialog Form Elements
const bookTitle = dialogForm.elements.title;
const bookAuthor = dialogForm.elements.author;
const bookPages = dialogForm.elements.pages;
const bookStatus = dialogForm.elements.status;

// Adding a book feature
addBookButton.addEventListener("click", () => {
  dialogForm.reset();
  dialog.showModal();
});
dialogCancelButton.addEventListener("click", () => dialog.close("cancel"));

dialogSubmitButton.addEventListener("click", (e) => {
  const titleIsMissing = checkIfMissing({
    input: bookTitle,
    errorMessage: "Title must be filled!",
  });
  const authorIsMissing = checkIfMissing({
    input: bookAuthor,
    errorMessage: "Author must be filled!",
  });
  const pagesIsMissing = checkIfMissing({
    input: bookPages,
    errorMessage: "Pages must be filled!",
  });

  if (titleIsMissing || authorIsMissing || pagesIsMissing) {
    return;
  }

  dialogForm.submit();

  dialog.close();
  addBookToLibrary(
    bookTitle.value,
    bookAuthor.value,
    bookPages.value,
    bookStatus.checked,
  );

  displayBook();
  console.table(myLibrary);
});

/* Form Validations */
function checkIfMissing({ input, errorMessage }) {
  if (!input.value.length) {
    input.setCustomValidity(errorMessage);
    input.reportValidity();
    return true;
  }
  input.setCustomValidity("");
  return false;
}

bookTitle.addEventListener("input", (e) =>
  checkIfMissing({ input: bookTitle, errorMessage: "Title must be filled!" }),
);
bookAuthor.addEventListener("input", (e) =>
  checkIfMissing({ input: bookAuthor, errorMessage: "Author must be filled!" }),
);
bookPages.addEventListener("input", (e) =>
  checkIfMissing({ input: bookPages, errorMessage: "Pages must be filled!" }),
);

// Changing status of a book
bookList.addEventListener("click", (e) => {
  // Gets the element if the e.target is .book-status or inside it
  const element = e.target.closest(".book-status");

  // Exits the function if the clicked item is outside the .book-status element
  if (!element) return;

  // Gets the closest .card that contains the element (in this case, .book-status)
  const card = element.closest(".card");

  const clickedCardID = card.getAttribute("data-id");

  if (element.classList.contains("read")) {
    element.classList.remove("read");
    element.classList.add("unread");
    element.textContent = "not read yet";
  } else {
    element.classList.remove("unread");
    element.classList.add("read");
    element.textContent = "has been read";
  }
  updateBookStatus(clickedCardID);
});

// Deleting a book card
bookList.addEventListener("click", (e) => {
  // Gets the closest .delete-button that contains e.target (in this case, e.target is the svg or its children elements)
  const deleteButton = e.target.closest(".delete-button");
  if (!deleteButton) return;

  // Gets the closest .card that contains the deleteButton
  const card = deleteButton.closest(".card");

  const clickedCardID = card.getAttribute("data-id");

  // If found, card will be removed
  if (card) {
    card.remove();

    myLibrary = myLibrary.filter((book) => book.id !== clickedCardID);
    console.table(myLibrary);
  }
});

// !!! OLD SYNTAX !!! FUNCTION CONSTRUCTOR
// function Book(title, author, pages, read, id) {
//   if (!new.target) {
//     throw Error("You must use the 'new' operator to call the constructor");
//   }

//   this.title = title;
//   this.author = author;
//   this.pages = pages;
//   this.read = read;
//   this.id = id;
// }

// Book.prototype.info = function () {
//   return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "has been read" : "not read yet"}`;
// };

// Book.prototype.toggleRead = function (object) {
//   object.read = !object.read;
// };

class Book {
  constructor(title, author, pages, read, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
  }
  info() {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "has been read" : "not read yet"}`;
  }

  toggleRead(object) {
    object.read = !object.read;
  }
}

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read, crypto.randomUUID());
  myLibrary.push(newBook);
}

function displayBook() {
  const cardsContainer = document.querySelector(".booklist");

  createBookCard(cardsContainer);
}

function createBookCard(cardsContainer) {
  const recentBook = myLibrary[myLibrary.length - 1];

  // Card
  const card = document.createElement("div");
  card.classList.add("card");
  card.setAttribute("data-id", recentBook.id);

  // Svg
  const svgNamespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNamespace, "svg");
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svg.setAttribute("height", "24px");
  svg.setAttribute("viewBox", "0 -960 960 960");
  svg.setAttribute("width", "24px");
  svg.setAttribute("fill", "#e3e3e3");
  svg.classList.add("delete-button");
  const path = document.createElementNS(svgNamespace, "path");
  path.setAttribute(
    "d",
    "M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z",
  );

  // Nest path inside SVG
  svg.appendChild(path);

  // Book title
  const titleSpan = document.createElement("span");
  titleSpan.classList.add("book-title", "truncate");
  titleSpan.textContent = recentBook.title;

  const authorSpan = document.createElement("span");
  authorSpan.classList.add("book-author", "truncate");
  authorSpan.textContent = recentBook.author;

  const pagesSpan = document.createElement("span");
  pagesSpan.classList.add("book-pages", "truncate");
  pagesSpan.textContent = recentBook.pages;

  const statusP = document.createElement("p");
  statusP.classList.add(
    "book-status",
    `${recentBook.read ? "read" : "unread"}`,
    "truncate",
  );
  statusP.textContent = recentBook.read ? "has been read" : "not read yet";

  // Assembles all elements into the card
  card.appendChild(svg);
  card.appendChild(titleSpan);
  card.appendChild(authorSpan);
  card.appendChild(pagesSpan);
  card.appendChild(statusP);

  cardsContainer.appendChild(card);
}

function updateBookStatus(clickedCardID) {
  myLibrary = myLibrary.map((object) => {
    if (object.id === clickedCardID) {
      object.toggleRead(object);
    }
    return object;
  });
}
