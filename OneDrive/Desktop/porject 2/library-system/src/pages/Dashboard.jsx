function Dashboard(){

  return(

    <div>

      <h2 className="text-3xl font-bold mb-6">
        Library Dashboard
      </h2>

      <div className="grid grid-cols-4 gap-6">

        <div className="p-6 bg-white shadow rounded">
          <p>Total Books</p>
          <h3 className="text-2xl font-bold">12847</h3>
        </div>

        <div className="p-6 bg-white shadow rounded">
          <p>Members</p>
          <h3 className="text-2xl font-bold">3429</h3>
        </div>

        <div className="p-6 bg-white shadow rounded">
          <p>Borrowed</p>
          <h3 className="text-2xl font-bold">847</h3>
        </div>

        <div className="p-6 bg-white shadow rounded">
          <p>Overdue</p>
          <h3 className="text-2xl font-bold">23</h3>
        </div>

      </div>

    </div>

  )
}

export default Dashboard