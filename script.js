  const books = [
  { id: 1, title: "The River Between", author: "Ngugi wa Thiong'o", genre: "Fiction", year: 1965, available: true },
  { id: 2, title: "Things Fall Apart", author: "Chinua Achebe", genre: "Fiction", year: 1958, available: false },
  { id: 3, title: "Unbowed", author: "Wangari Maathai", genre: "Memoir", year: 2006, available: true },
  { id: 4, title: "Eloquent JavaScript", author: "Marijn Haverbeke", genre: "Tech", year: 2018, available: true },
  { id: 5, title: "Dust", author: "Yvonne Adhiambo Owuor", genre: "Fiction", year: 2014, available: false },
  { id: 6, title: "Clean Code", author: "Robert C. Martin", genre: "Tech", year: 2008, available: true },
];

let bookShelf = document.getElementById('books-shelf')
let searchform = document.getElementById('search-form')
let dropDown = document.getElementById('dropdown')
let dropDownButton = document.getElementById('dropdown-button')

searchform.addEventListener('submit', searchForm)

// render books with a selected genre or all
dropDown.addEventListener('change', () => {
        const book = books.filter(
            (item) => item.genre.toLowerCase().includes(dropDown.value.toLocaleLowerCase())
        )
        // link the remaining 'All' option to the global books array
        book.length > 0 ? renderBooks(book) : renderBooks(books)
    }
)

function renderBooks(b = books) {
    searchform.reset()
    bookShelf.replaceChildren()
    for(let i = 0; i < b.length; i++){

        let div = document.createElement('div')
        let title = document.createElement('h2')
        let author = document.createElement('p')
        let year = document.createElement('p')
        let genre = document.createElement('p')
        let available = document.createElement('button')

        available.addEventListener('click', () => handleBorrow(b,i))

        title.textContent = b[i].title
        author.textContent = b[i].author
        year.textContent = b[i].year
        genre.textContent = b[i].genre

        //style a book card
        div.className = 'book-card'

        // change button text and color on book abailability
        if(b[i].available) {
            available.textContent = 'Borrow'; div.classList.remove('borrowed')
        } else {
            available.textContent = 'Return'; div.classList.add('borrowed')
        }
        
        bookShelf.appendChild(div)
        div.appendChild(title)
        div.appendChild(author)
        div.appendChild(year)
        div.appendChild(genre)
        div.appendChild(available)
    
    }
}
renderBooks()

function searchForm(e) {
    e.preventDefault()
    let search = e.target.search.value.toLowerCase()
    let filter = dropDown.value.toLocaleLowerCase()
    const searchedBook = books.filter(
        (item) => item.title.toLowerCase().includes(search) || item.author.toLowerCase().includes(search) || String(item.year).toLowerCase().includes(search) || item.genre.toLowerCase().includes(search)
    )

    // use search filter dropdown
    if(filter === 'all') {
        renderBooks(searchedBook)
    }else{
        renderBooks(searchedBook.filter(item => item.genre.toLowerCase().includes(filter)))
    }
}

function groupByGenre() {
    let genres = []
    books.forEach(
        (x) => {
            let l = x.genre
            if(!genres.includes(l)) {
                genres.push(l)
            }
        }
    )

    for (let i = 0; i < genres.length; i++) {
        let dropDownItem = document.createElement('option')

        dropDownItem.textContent = genres[i]
        dropDown.value = genres[i]

        dropDown.appendChild(dropDownItem)
    }
}

groupByGenre()

// change borrowed status on clicking borrow/return
function handleBorrow(book, index) {
    if(book[index].available) {
        book[index].available = false
    } else {
        book[index].available = true
    }
    renderBooks(book)
}