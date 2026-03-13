import Users from "./components/Users";

function App() {
  return (
    <div className="app-shell">
      <main className="app">
        <p className="eyebrow">Lab MST - Question 2</p>
        <h1>Users Directory</h1>
        <p className="subtitle">
          Data fetched from JSONPlaceholder using useEffect and displayed with map().
        </p>
        <Users />
      </main>
    </div>
  );
}

export default App;
