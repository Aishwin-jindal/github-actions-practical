function Header(){

  return(
    <header className="bg-white border-b p-4 flex justify-between">

      <input
        type="text"
        placeholder="Search books..."
        className="border px-3 py-2 rounded"
      />

      <button className="bg-amber-500 text-white px-4 py-2 rounded">
        Add Book
      </button>

    </header>
  )
}

export default Header