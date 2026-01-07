const bookForm = document.getElementById('bookForm');
const bookTable = document.querySelector('#bookTable tbody');

let books = JSON.parse(localStorage.getItem('books')) || [];

// Display books
function displayBooks() {
    bookTable.innerHTML = '';
    books.forEach((book, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.isbn}</td>
            <td><button class="action-btn" onclick="deleteBook(${index})">Delete</button></td>
        `;
        bookTable.appendChild(row);
    });
}

// Add book
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const isbn = document.getElementById('isbn').value;

    books.push({ title, author, isbn });
    localStorage.setItem('books', JSON.stringify(books));
    bookForm.reset();
    displayBooks();
    alert("✅ Book Added Successfully!");
});

// Delete book
function deleteBook(index) {
    books.splice(index, 1);
    localStorage.setItem('books', JSON.stringify(books));
    displayBooks();
}

displayBooks();
