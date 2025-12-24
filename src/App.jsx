import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow w-96 space-y-4">
        <h1 className="text-xl font-bold text-center">Redux ToDo</h1>
        <AddTask />
        <ListTask />
      </div>
    </div>
  );
}

export default App;
