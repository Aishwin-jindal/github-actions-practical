function Sidebar({ setPage }) {

  return (
    <aside className="w-64 bg-gray-900 text-white p-6">

      <h1 className="text-xl font-bold mb-10">
        ShelfX
      </h1>

      <ul className="space-y-3">

        <li>
          <button onClick={()=>setPage("dashboard")}>
            Dashboard
          </button>
        </li>

        <li>
          <button onClick={()=>setPage("catalog")}>
            Book Catalog
          </button>
        </li>

        <li>
          <button onClick={()=>setPage("members")}>
            Members
          </button>
        </li>

        <li>
          <button onClick={()=>setPage("transactions")}>
            Transactions
          </button>
        </li>

        <li>
          <button onClick={()=>setPage("analytics")}>
            Analytics
          </button>
        </li>

        <li>
          <button onClick={()=>setPage("settings")}>
            Settings
          </button>
        </li>

      </ul>

    </aside>
  );
}

export default Sidebar;