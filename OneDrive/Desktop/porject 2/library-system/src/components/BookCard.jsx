function BookCard({book}){

  return(

    <div className="bg-white shadow rounded p-4">

      <h3 className="font-bold">
        {book.title}
      </h3>

      <p className="text-gray-500">
        {book.author}
      </p>

      <button className="mt-3 bg-amber-500 text-white px-3 py-1 rounded">
        Borrow
      </button>

    </div>

  )
}

export default BookCard