const myLibrary = [];

function Book(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.info = function () {
        return `${this.title} by ${this.author}, ${this.pages}`
    }
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages) {

    const book = new Book(title, author, pages);
    // console.log(book);
    myLibrary.push(book);

}

addBookToLibrary("Atomic Habits", "James Clear", "295 Pages");
addBookToLibrary("Encyclopedia Brown", "Donald J. Sobol", "60 Pages");
console.log(myLibrary);


Book.prototype.togglingStatus = function (div) {

    const readStatus = document.createElement("button");
    readStatus.classList.add("readStatus");
    readStatus.textContent = "Read";
    div.append(readStatus);

    readStatus.addEventListener("click", () => {
        if (readStatus.textContent == "Not Read") {
            readStatus.textContent = "Read";
        } else {
            readStatus.textContent = "Not Read";
        }
    });
}

function displayingBooksToPage() {

    for (let i = 0; i < myLibrary.length; i++) {

        const divCards = document.createElement("div");
        divCards.classList.add("cards");
        document.body.appendChild(divCards);

        const article = document.createElement("article");
        article.classList.add("card");
        divCards.appendChild(article);

        const header = document.createElement("header");
        article.appendChild(header);
        const h2 = document.createElement("h2");
        h2.textContent = myLibrary[i].title;
        header.appendChild(h2);

        const div = document.createElement("div");
        div.classList.add("content");
        article.appendChild(div);

        const p = document.createElement("p");

        p.textContent = myLibrary[i].author + ', ' + myLibrary[i].pages;

        div.appendChild(p);

        const togglebtn = new Book();
        togglebtn.togglingStatus(div);

        const br = document.createElement("br");
        br.classList.add("br");
        div.append(br);


        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("deleteBtn")
        deleteBtn.textContent = "Delete";
        div.append(deleteBtn);

        deleteBtn.addEventListener("click", () => {
            divCards.remove();
        });

    }

}
displayingBooksToPage();

const newBookBtn = document.createElement("BUTTON");
newBookBtn.classList.add("newBookBtn");
newBookBtn.textContent = "New Book"
document.body.appendChild(newBookBtn);

const dialog = document.getElementById("dialog");
newBookBtn.addEventListener("click", function () {
    dialog.showModal();
});

const cancelBtn = document.getElementById("cancelBtn");
cancelBtn.addEventListener("click", () => {
    dialog.close();
});

const addBtn = document.getElementById("addBtn");
const form = document.getElementById("form");

form.addEventListener("submit", () => {

    const bookTitle = document.querySelector("#bookTitle").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;

    function displayingBooksToPage() {
        for (let i = myLibrary.length - 1; i < myLibrary.length; i++) {

            const divCards = document.createElement("div");
            divCards.classList.add("cards");
            document.body.appendChild(divCards);

            const article = document.createElement("article");
            article.classList.add("card");
            divCards.appendChild(article);

            const header = document.createElement("header");
            article.appendChild(header);
            const h2 = document.createElement("h2");
            h2.textContent = myLibrary[i].title;
            header.appendChild(h2);

            const div = document.createElement("div");
            div.classList.add("content");
            article.appendChild(div);

            const p = document.createElement("p");
            p.textContent = myLibrary[i].author + ', ' + myLibrary[i].pages + ' ' + 'Pages';

            div.appendChild(p);
            const togglebtn = new Book();
            togglebtn.togglingStatus(div);

            const br = document.createElement("br");
            br.classList.add("br");
            div.append(br);

            const deleteBtn = document.createElement("button");
            deleteBtn.classList.add("deleteBtn")
            deleteBtn.textContent = "Delete";
            div.append(deleteBtn)

            deleteBtn.addEventListener("click", () => {
                divCards.remove();
            });
        }
    }
    event.preventDefault();
    dialog.close();
    addBookToLibrary(bookTitle, author, pages);
    displayingBooksToPage();
});
