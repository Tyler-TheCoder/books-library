function Book(title, author, pages, isRead) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = isRead;
}

const crimeAnePunishment = new Book(
  "crime and punishment",
  "Fyodor Dostoevsky",
  356,
  false,
);

const myLibrary = []; // the array where i store books

const library = document.getElementById("library");

const addBook = document.getElementById("add-book");
const dialog = document.getElementById("dialog");
const cancelBtn = document.getElementById("cancel");

const authorFrm = document.getElementById("author");
const titleFrm = document.getElementById("title");
const pagesFrm = document.getElementById("pages");
const linkFrm = document.getElementById("link");



// addBook.onclick = addBookToLibrary;
addBook.addEventListener("click", () => {
  dialog.showModal();
});

dialog.addEventListener("click", (e) => {
  // Check if clicked on the backdrop (not inside the dialog content)
  if (e.target === dialog) {
    dialog.close("cancelled");
  }
});

cancelBtn.addEventListener("click", () => {
  dialog.close("cancel");
});


dialog.addEventListener("close", () => {
  // get infos from user
  const author = authorFrm.value;
  const title = titleFrm.value;
  const pages = pagesFrm.value;
  const link = linkFrm.value;

  if (author !== "" && title !== "" && pages !== "") {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.innerHTML = `
    <a href="${link}" target="_blank">
   <button class="delete">
                    <svg xmlns="http://www.w3.org/2000/svg" id="close-icon" viewBox="0 0 24 24" fill="currentColor">
                        <title>close</title>
                        <path
                            d="M13.46,12L19,17.54V19H17.54L12,13.46L6.46,19H5V17.54L10.54,12L5,6.46V5H6.46L12,10.54L17.54,5H19V6.46L13.46,12Z" />
                    </svg>
    </button>

  <img src="./images/no-file-found.jpeg" alt="book-picture" class="book-picture">
          <div class="book-description">
                    <div class="right">
                        <p><strong>Author :</strong> </p>
                    </div>
                    <div class="left">
                        <p> &nbsp;${author}</p>
                    </div>


                    <div class="right">
                        <p><strong>Title :</strong> </p>
                    </div>
                    <div class="left">
                        <p>&nbsp;${title}</p>
                    </div>


                    <div class="right">
                        <p><strong>Pages :</strong> </p>
                    </div>
                    <div class="left">
                        <p>&nbsp;${pages}</p>
                    </div>
            </div>
  `;

    library.append(card);
  }
});

// Event delegation - listen for clicks on the library container
library.addEventListener('click', (e) => {
  // Check if the clicked element is the delete button or its SVG child
  if (e.target.closest('.delete')) {
    // Find the card and remove it
    e.target.closest('.book-card').remove();
  }
});


