import './App.css'
import Greeting from './Components/Greet';
function App() {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-900">
  <div className="flex flex-col items-center gap-6">
    <h1 className="text-cyan-400 text-2xl font-bold">
      Click and Count
    </h1>

    <Greeting name="Joy" />
  </div>
</div>
  );
}

export default App;