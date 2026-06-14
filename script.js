// 1. Data Layer System Storage
const myLibrary = [];

// 2. Book Constructor Blueprint
function Book(title, author, pages, isRead) {
    this.id = crypto.randomUUID(); // Stable identifier token assignment
    this.title = title;
    this.author = author;
    this.pages = Number(pages);
    this.isRead = Boolean(isRead);
}

// 3. Object Prototype Bindings (Shared functionality memory token savings)
Book.prototype.toggleReadStatus = function() {
    this.isRead = !this.isRead;
};

// 4. Controller Layer Data Mutation Functions
function addBookToLibrary(title, author, pages, isRead) {
    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
    renderLibrary();
}

// 5. View Layer DOM Representation Render Execution Loop
function renderLibrary() {
    const grid = document.getElementById("library-grid");
    grid.innerHTML = ""; // Clear existing grid interface cleanly

    myLibrary.forEach((book) => {
        const card = document.createElement("div");
        card.classList.add("book-card");
        card.setAttribute("data-id", book.id); // Sync DOM element with Object Array element

        card.innerHTML = `
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by <span>${book.author}</span></p>
                <p class="book-pages">${book.pages} pages</p>
            </div>
            <div class="card-controls">
                <button class="status-btn ${book.isRead ? 'read' : 'unread'}">
                    ${book.isRead ? '✓ Read' : '✗ Unread'}
                </button>
                <button class="remove-btn" title="Remove Book">
                    <svg viewBox="0 0 24 24"><path fill="currentColor" d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" /></svg>
                </button>
            </div>
        `;

        // Interactive Button Bindings inside the Card view
        const removeButton = card.querySelector(".remove-btn");
        removeButton.addEventListener("click", () => handleRemoveBook(book.id));

        const statusButton = card.querySelector(".status-btn");
        statusButton.addEventListener("click", () => handleToggleStatus(book.id));

        grid.appendChild(card);
    });
}

// 6. Action Handlers
function handleRemoveBook(bookId) {
    const index = myLibrary.findIndex(book => book.id === bookId);
    if (index !== -1) {
        myLibrary.splice(index, 1);
        renderLibrary();
    }
}

function handleToggleStatus(bookId) {
    const book = myLibrary.find(book => book.id === bookId);
    if (book) {
        book.toggleReadStatus();
        renderLibrary();
    }
}

// 7. Dialog / Modal Interactivity Module Setup
document.addEventListener("DOMContentLoaded", () => {
    const dialog = document.getElementById("book-dialog");
    const openDialogBtn = document.getElementById("new-book-btn");
    const closeDialogBtn = document.getElementById("cancel-dialog-btn");
    const form = document.getElementById("book-form");

    openDialogBtn.addEventListener("click", () => {
        form.reset(); // Wipe old entries clear cleanly before showing
        dialog.showModal();
    });

    closeDialogBtn.addEventListener("click", () => {
        dialog.close();
    });

    form.addEventListener("submit", (e) => {
        // Prevents default HTTP post behavior to dummy server destinations
        e.preventDefault(); 

        const title = document.getElementById("form-title").value;
        const author = document.getElementById("form-author").value;
        const pages = document.getElementById("form-pages").value;
        const isRead = document.getElementById("form-read").checked;

        addBookToLibrary(title, author, pages, isRead);
        dialog.close();
    });

    // Seed Dummy Data Instantly to test visuals safely
    addBookToLibrary("The Fellowship of the Ring", "J.R.R. Tolkien", 423, true);
    addBookToLibrary("Clean Code", "Robert C. Martin", 464, false);
});