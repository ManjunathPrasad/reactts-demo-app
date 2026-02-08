import { useState } from "react";

type Greetingprops = {
    name: string;
}

function Greeting({name}: Greetingprops){
    const [count, setCount] = useState<number>(0);
    
    return (
    <div className="h-screen flex flex-col items-center justify-center bg-slate-900 gap-4">
      <p className="text-white">Hi {name}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-sky-500 text-white px-4 py-1 rounded hover:bg-sky-700 "
      >
        Click here
      </button>
      <p className="text-white">Clicked {count} times</p>
    </div>
  );
}

export default Greeting;