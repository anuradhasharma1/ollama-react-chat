import { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    setLoading(true);
    const res = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3.2",
        prompt: prompt,
        stream: false,
      }),
    });
    const data = await res.json();
    setResponse(data.response);
    setLoading(false);
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center gap-4 py-10">
        <h1 className=" font-bold text-6xl">AI Chat</h1>
        <input
        className="border w-1/2 px-4 py-1 border-black"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask Anything..."
        />
        <button className=" bg-black text-white px-2 py-1 border border-white rounded-md cursor-pointer" onClick={askAI}>Enter</button>
        {loading && <p>Loading...</p>}
        {response && <p className=" w-1/2 ">{response}</p>}
      </div>
    </>
  );
}

export default App;
