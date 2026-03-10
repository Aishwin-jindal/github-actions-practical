import books from "../data/books";
import BookCard from "../components/BookCard";

function Catalog(){

  return(

    <div>

      <h2 className="text-3xl font-bold mb-6">
        Book Catalog
      </h2>

      <div className="grid grid-cols-4 gap-6">

        {books.map(book => (
          <BookCard key={book.id} book={book}/>
        ))}

      </div>

    </div>

  )
}

export default Catalog