
// // const myLibrary = [{ title: "Who will cry when You die" }, { title: "Rise of the Reader" }, { title: "Eat that Frog" }];

// // // const myLibrary = [];



// // function Book(title, author, pages, readInfo) {

// //     this.title = title;

// //     this.author = author;

// //     this.pages = pages;

// //     this.readInfo = readInfo;

// //     this.id = crypto.randomUUID();

// // }



// // function addBookToLibrary(title, author, pages, readInfo) {

// //     let Book1 = new Book(

// //         title, author, pages, readInfo

// //     );

// //     // console.log(Book1);

// //     myLibrary.push(Book1);

// //     // console.lo(myLibrary);

// // }

// // addBookToLibrary('Think and Grow Rich', 'Napoleon Hill', 'idk', 'a bit read');

// // addBookToLibrary('Atomic Habits', 'JC', 'idk', 'read');

// // console.log(myLibrary);

// // // console.table(myLibrary)



// // //manually add few books which mean object to array

// // //write function that loops array

// // //display each book on page in table or each on card

// // //book and its structures
// // //title
// // //author
// // //pages
// // //readInfo

// // // in javscript add html in js and loop it times that the object till end maybe it works but fucking trying to understand what they are trying to say, but my mind cant get it. OMG its been weeks for struggling. In my mind it feels like a fear to now that i can't do this shit, compelled to see solution.

// // // What should i do now?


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
// const atomicHabits = new Book("Atomic Habits", "James Clear", "295 Pages", "Read");
// console.log(atomicHabits.info());

// create function: that can take some arguments
//create book from those arguments and store new book object into array
// book objects have unique id

//write func that loops array and display each book on their own card in page.
//it might help to add few books manually so you can see the display
//create func, loop through arr, add all things in card.

//loop through array and add every value to page.
//make html from js
// console.log(myLibrary[i].title, myLibrary[i].author,myLibrary[i].pages, myLibrary[i].read);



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

//add remove btn on each card
// //add functionality of removing that card.

// Add a button on each book’s display to change its read status.
// To facilitate this you will want to create Book prototype function that toggles a book instance’s read status.

// add New Book btn
//display a form by dialogs and models
//  input author, title, pages, whether read or not.
//'add' button on the form end.


const newBookBtn = document.createElement("BUTTON");
newBookBtn.classList.add("newBookBtn");
newBookBtn.textContent = "New Book"
document.body.appendChild(newBookBtn);

// There will be button
// i click and modal dialogue opens in which input there.
// add cancel button with close modal
// add Add button
// on click add btn, the values of input should be transfer to array
//on click add btn event prevent and
//the values of input should be transfer to addBookToLibrary
//.getelementbyID{}.value = ''



const dialog = document.getElementById("dialog");
newBookBtn.addEventListener("click", function () {
    dialog.showModal();
});

const cancelBtn = document.getElementById("cancelBtn");
cancelBtn.addEventListener("click", () => {
    dialog.close();
});
//................

const addBtn = document.getElementById("addBtn");



const form = document.getElementById("form");
// addBtn.addEventListener("submit", () => {
form.addEventListener("submit", () => {

    const bookTitle = document.querySelector("#bookTitle").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;

    // console.log(typeof (pages));
    ;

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

// Add a button on each book’s display to change its read status.

//To facilitate this you will want to create Book prototype function that toggles a book instance’s read status.



// });
// if any of one is empty or all empty then return else add
// On click add, if all values is not written then not display.

// if mylibrary[i], ,   == having value, then this, else break or exit. nothing should display.

// Not display if 1 input value added. if p
//On click add, display only when all values are added.


// Add a button on each book’s display to remove the book from the library.
// You will need to associate your DOM elements with the actual book objects in some way. One easy solution is giving them a data-attribute that corresponds to the unique id of the respective book object.


//add remove btn on each card
//add functionality of removing that card.

//Add a button on each book’s display to change its read status.

//To facilitate this you will want to create Book prototype function that toggles a book instance’s read status.

//Add btn on each book display
//create Book prototype that with toggling change read to Not Read.