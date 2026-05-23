import { useState } from "react";
import UrlForm from "../components/UrlForm";
import ResultCard from "../components/ResultCard";

function Home() {
  const [result, setResult] = useState("");

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center px-4">

      {/* HERO SECTION */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-white mb-3 leading-tight">
          Shorten Your Links <br />
          <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Track Everything
          </span>
        </h1>

        <p className="text-gray-400 text-lg">
          Fast. Clean. Powerful URL shortener 🚀
        </p>
      </div>

      {/* MAIN CARD */}
      <div className="w-full max-w-2xl bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl">

        <UrlForm setResult={setResult} />
        <ResultCard shortUrl={result} />

      </div>

    </div>
  );
}

export default Home;