// Search and filter books

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const bookCards = document.querySelectorAll(".book-card");
const noBooks = document.getElementById("noBooks");

function filterBooks() {

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    let visibleBooks = 0;

    bookCards.forEach(function(card) {

        const title = card.dataset.title.toLowerCase();
        const author = card.dataset.author.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch =
            title.includes(searchText) ||
            author.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleBooks++;
        } else {
            card.style.display = "none";
        }
    });

    if (visibleBooks === 0) {
        noBooks.style.display = "block";
    } else {
        noBooks.style.display = "none";
    }
}

searchInput.addEventListener("input", filterBooks);
categoryFilter.addEventListener("change", filterBooks);


// My Library

let myLibrary = [];

function addToLibrary(bookName) {

    if (myLibrary.includes(bookName)) {
        alert("This book is already in your library!");
        return;
    }

    myLibrary.push(bookName);

    displayLibrary();

    alert(bookName + " has been added to your library!");
}


function displayLibrary() {

    const libraryList = document.getElementById("libraryList");

    if (myLibrary.length === 0) {

        libraryList.innerHTML =
            '<p class="empty-message">You haven\'t added any books yet.</p>';

        return;
    }

    libraryList.innerHTML = "";

    myLibrary.forEach(function(book, index) {

        const libraryItem = document.createElement("div");

        libraryItem.className = "library-item";

        libraryItem.innerHTML = `
            <span>📖 ${book}</span>
            <button class="remove-btn" onclick="removeFromLibrary(${index})">
                Remove
            </button>
        `;

        libraryList.appendChild(libraryItem);
    });
}


// Remove book

function removeFromLibrary(index) {

    myLibrary.splice(index, 1);

    displayLibrary();
}