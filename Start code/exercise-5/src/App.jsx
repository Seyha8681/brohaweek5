import Card from "./components/Card.jsx";
import data from "./data.js";
import "./index.css";

function App() {
  return (
    <>
      <header className="app-header">
        <h1>Player</h1>
        <p>Where would you like to choose?</p>
      </header>

      <main className="card-container">
        {data.map((item) => (
          <Card key={item.id} cardData={item} />
        ))}
      </main>
    </>
  );
}

export default App;
