import React from "react";
import Home from "./pages/home";

const App = () => {
  return (
    <div className="relative min-h-screen w-full text-surface flex flex-col h-screen bg-background justify-between font-sans ">
      {/* <h1 className="font-black text-4xl">Main Heading</h1>
      <h1 className="font-bold text-2xl">Section Heading</h1>
      <h1 className="font-normal">Regular paragraph text.</h1>
      <h1 className="font-medium">Medium text</h1>
      <h1 className="font-semibold">Semibold text</h1>
      <h1 className="font-light">Light supporting text</h1> */}
      <Home />
    </div>
  );
};

export default App;
