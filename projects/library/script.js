// The array is the source of truth. Cards are rendered from this data.
const myLibrary = [];
let nextId = 0;

function Book(title, author, pages, read) {
  this.id = globalThis.crypto?.randomUUID?.() ?? "book-" + (++nextId);
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// One shared method is available to every Book instance.
Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  return book;
}

const books = document.querySelector("#books");
const dialog = document.querySelector("#book-dialog");
const form = document.querySelector("#book-form");
const feedback = document.querySelector("#feedback");

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderLibrary() {
  books.replaceChildren();
  myLibrary.forEach(book => {
    const card = element("article", "", "book");
    card.dataset.id = book.id;
    const icon = element("div", "", "book-icon");
    icon.setAttribute("aria-hidden", "true");
    const status = element("span", book.read ? "Finished" : "To read",
      book.read ? "badge done" : "badge");
    const actions = element("div", "", "actions");
    const toggle = element("button", book.read ? "Mark unread" : "Mark read", "secondary");
    toggle.type = "button";
    toggle.dataset.action = "toggle";
    const remove = element("button", "Remove", "remove");
    remove.type = "button";
    remove.dataset.action = "remove";
    actions.append(toggle, remove);
    card.append(icon, element("h3", book.title), element("p", book.author, "author"),
      element("p", book.pages + " pages", "pages"), status, actions);
    books.append(card);
  });
  const finished = myLibrary.filter(book => book.read).length;
  document.querySelector("#total").textContent = myLibrary.length;
  document.querySelector("#finished").textContent = finished;
  document.querySelector("#unread").textContent = myLibrary.length - finished;
  document.querySelector("#count").textContent = myLibrary.length + " books";
  document.querySelector("#empty").hidden = myLibrary.length !== 0;
}

// A single event listener handles buttons on all current and future cards.
books.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = button.closest(".book").dataset.id;
  const index = myLibrary.findIndex(book => book.id === id);
  if (index === -1) return;
  const book = myLibrary[index];
  if (button.dataset.action === "remove") {
    myLibrary.splice(index, 1);
    feedback.textContent = book.title + " removed.";
  } else {
    book.toggleRead();
    feedback.textContent = book.title + " updated.";
  }
  renderLibrary();
});

document.querySelector("#new-book").addEventListener("click", () => {
  form.reset();
  dialog.showModal();
  form.elements.title.focus();
});
document.querySelector("#close").addEventListener("click", () => dialog.close());
document.querySelector("#cancel").addEventListener("click", () => dialog.close());

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = form.elements.title.value.trim();
  const author = form.elements.author.value.trim();
  const pages = Number(form.elements.pages.value);
  if (!title || !author) {
    alert("Please enter a title and an author.");
    return;
  }
  if (!Number.isInteger(pages) || pages < 1 || pages > 100000) return;
  addBookToLibrary(title, author, pages, form.elements.read.checked);
  feedback.textContent = title + " added.";
  dialog.close();
  form.reset();
  renderLibrary();
});

// Sample data for the academic demonstration.
addBookToLibrary("Atomic Habits", "James Clear", 320, true);
addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", 180, false);
addBookToLibrary("Clean Code", "Robert C. Martin", 464, false);
renderLibrary();
