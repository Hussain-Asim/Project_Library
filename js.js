const libraryArray = [];

/* Class Syntax
class User {
  constructor(name) {
    this.name = name;
  }
  sayHi() {
    alert(this.name);
  }
}
// Usage:
let user = new User("John");
user.sayHi();
*/

class BookObject {

    constructor(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.id = crypto.randomUUID();

    }

    info() {
        return `${this.title} by ${this.author}, ${this.pages}`
    }
}

function addBookObjectToLibraryArray(title, author, pages) {

    const bookObject = new BookObject(title, author, pages);
    libraryArray.push(bookObject);
    console.log(bookObject);

}

addBookObjectToLibraryArray("Atomic Habits", "James Clear", "295 Pages");
addBookObjectToLibraryArray("Encyclopedia Brown", "Donald J. Sobol", "60 Pages");
console.log(libraryArray);


BookObject.prototype.ToggleReadUnreadBtn = function (div) {

    const readBtn = document.createElement("button");
    readBtn.classList.add("readStatus");
    readBtn.textContent = "Read";
    div.append(readBtn);

    readBtn.addEventListener("click", () => {
        if (readBtn.textContent == "Not Read") {
            readBtn.textContent = "Read";
        } else {
            readBtn.textContent = "Not Read";
        }
    });
}

displayingBookObjectToPage();
function displayingBookObjectToPage() {

    for (let i = 0; i < libraryArray.length; i++) {

        const cardDiv = document.createElement("div");
        cardDiv.classList.add("cards");
        document.body.appendChild(cardDiv);

        const article = document.createElement("article");
        article.classList.add("card");
        cardDiv.appendChild(article);

        const header = document.createElement("header");
        article.appendChild(header);
        const h2 = document.createElement("h2");
        h2.textContent = libraryArray[i].title;
        header.appendChild(h2);

        const div = document.createElement("div");
        div.classList.add("content");
        article.appendChild(div);

        const p = document.createElement("p");

        p.textContent = libraryArray[i].author + ', ' + libraryArray[i].pages;

        div.appendChild(p);

        //article
        //  header
        //      h2
        //  div 
        //      p
        //      readBtn
        //      br

        const bookObjectPrototypeAccess = new BookObject();
        bookObjectPrototypeAccess.ToggleReadUnreadBtn(div);

        const br = document.createElement("br");
        br.classList.add("br");
        div.append(br);


        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("deleteBtn")
        deleteBtn.textContent = "Delete";
        div.append(deleteBtn);

        deleteBtn.addEventListener("click", () => {
            cardDiv.remove();
        });
    }
}

const newBookBtn = document.createElement("BUTTON");
newBookBtn.classList.add("newBookBtn");
newBookBtn.textContent = "New Book"
document.body.appendChild(newBookBtn);

const dialogPop = document.getElementById("dialog");
newBookBtn.addEventListener("click", function () {
    dialogPop.showModal();
});

const formCancelBtn = document.getElementById("cancelBtn");
formCancelBtn.addEventListener("click", () => {
    dialogPop.close();
});


const formAddBtn = document.getElementById("addBtn");
const form = document.getElementById("form");

form.addEventListener("submit", () => {

    const formBookTitleInputValue = document.querySelector("#bookTitle").value;
    const formAuthorInputValue = document.querySelector("#author").value;
    const formPagesInputValue = document.querySelector("#pages").value;

    function displayingBookObjectToPage() {
        for (let i = libraryArray.length - 1; i < libraryArray.length; i++) {

            const cardDiv = document.createElement("div");
            cardDiv.classList.add("cards");
            document.body.appendChild(cardDiv);

            const article = document.createElement("article");
            article.classList.add("card");
            cardDiv.appendChild(article);

            const header = document.createElement("header");
            article.appendChild(header);
            const h2 = document.createElement("h2");
            h2.textContent = libraryArray[i].title;
            header.appendChild(h2);

            const div = document.createElement("div");
            div.classList.add("content");
            article.appendChild(div);

            const p = document.createElement("p");
            p.textContent = libraryArray[i].author + ', ' + libraryArray[i].pages + ' ' + 'Pages';

            div.appendChild(p);
            const bookObjectPrototypeAccess = new BookObject();
            bookObjectPrototypeAccess.ToggleReadUnreadBtn(div);

            const br = document.createElement("br");
            br.classList.add("br");
            div.append(br);

            const deleteBtn = document.createElement("button");
            deleteBtn.classList.add("deleteBtn")
            deleteBtn.textContent = "Delete";
            div.append(deleteBtn)

            deleteBtn.addEventListener("click", () => {
                cardDiv.remove();
            });
        }
    }
    event.preventDefault();
    dialogPop.close();
    addBookObjectToLibraryArray(formBookTitleInputValue, formAuthorInputValue, formPagesInputValue);
    displayingBookObjectToPage();
});

