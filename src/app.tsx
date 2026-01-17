import TuneList from "./components/tune-list";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-slate-800 shadow-md">
        <div className="px-4 py-3">
          <h1 className="text-xl font-semibold text-white">Ferglie :: Tunes</h1>
        </div>
      </header>
      <main>
        <TuneList />
      </main>
    </div>
  );
}

export default App;
