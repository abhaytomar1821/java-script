// App.jsx

import "./App.css";

function App() {
  return (
    <div className="main">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">

          <div className="circle"></div>

          <h2>Verdant</h2>

        </div>

        <div className="links">
          <a href="#">Care</a>
          <a href="#">Schedule</a>
          <a href="#">Journal</a>
          <a href="#">Join</a>
        </div>

      </nav>

      {/* CONTENT */}

      <div className="content">

        <p className="top-text">REFERENCE</p>

        <h1>A simple watering schedule</h1>

        <p className="sub-text">
          Approximate watering interval by plant type (spring–summer)
        </p>

        {/* TABLE */}

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Plant</th>
                <th>Light needs</th>
                <th>Water every</th>
                <th>Difficulty</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>Snake Plant</td>
                <td>Low → bright</td>
                <td>2–3 weeks</td>
                <td>Easy</td>
              </tr>

              <tr>
                <td>Pothos</td>
                <td>Medium</td>
                <td>1–2 weeks</td>
                <td>Easy</td>
              </tr>

              <tr>
                <td>Monstera</td>
                <td>Bright indirect</td>
                <td>7 days</td>
                <td>Medium</td>
              </tr>

              <tr>
                <td>Fiddle-leaf Fig</td>
                <td>Bright indirect</td>
                <td>5–7 days</td>
                <td>Hard</td>
              </tr>

            </tbody>

          </table>

        </div>

        <p className="bottom-text">
          Reduce watering in winter
        </p>

      </div>

    </div>
  );
}

export default App;