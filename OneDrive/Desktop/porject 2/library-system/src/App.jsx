import React from "react";

function App() {
  return (
    <div>

      {/* Sidebar */}
      <div style={{display:"flex",minHeight:"100vh"}}>

        <aside style={{width:"250px",background:"#1e1e1e",color:"white",padding:"20px"}}>
          <h2>ShelfX</h2>

          <ul style={{listStyle:"none",padding:0}}>
            <li style={{margin:"10px 0"}}>Dashboard</li>
            <li style={{margin:"10px 0"}}>Books</li>
            <li style={{margin:"10px 0"}}>Members</li>
            <li style={{margin:"10px 0"}}>Transactions</li>
            <li style={{margin:"10px 0"}}>Analytics</li>
            <li style={{margin:"10px 0"}}>Settings</li>
          </ul>
        </aside>

        {/* Main content */}

        <main style={{flex:1,padding:"30px",background:"#f5f5f5"}}>

          <h1>Library Dashboard</h1>
          <p>Welcome to ShelfX Library Management System</p>

          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"20px",marginTop:"30px"}}>

            <div style={{background:"white",padding:"20px",borderRadius:"10px"}}>
              <h3>Total Books</h3>
              <h2>12,847</h2>
            </div>

            <div style={{background:"white",padding:"20px",borderRadius:"10px"}}>
              <h3>Members</h3>
              <h2>3,429</h2>
            </div>

            <div style={{background:"white",padding:"20px",borderRadius:"10px"}}>
              <h3>Borrowed</h3>
              <h2>847</h2>
            </div>

            <div style={{background:"white",padding:"20px",borderRadius:"10px"}}>
              <h3>Overdue</h3>
              <h2>23</h2>
            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

export default App;