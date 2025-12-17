import React from "react";
import Home from "../Pages/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-[url(M:\full-stack\My_ToDo\Todo\bg.jpg)] bg-cover bg-no-repeat flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-green-400  rounded-lg shadow-xl overflow-hidden">
        <Home />
      </div>
    </div>
  );
}
