

function Book (title,author,pages,isRead)
{
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = isRead;
    this.info = function() 
    {
        console.log(`${title} by ${author} , has ${pages} pages , ${(isRead)? "read" : "not read yet"}.`);
    }
}
const theFool = new Book("the Fool","Dostoefsky",245,false);
theFool.info();



const myLibrary = []; // the array where i store books

function Book ()
{

}

function addBookToLibrary()
{

}
