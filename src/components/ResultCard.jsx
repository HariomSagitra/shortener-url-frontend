import { FaCopy } from "react-icons/fa";
import toast from "react-hot-toast";

function ResultCard({ shortUrl }) {
  if (!shortUrl) return null;

  const copy = () => {
    navigator.clipboard.writeText(shortUrl);
    toast.success("Copied!");
  };

  return (
    <div className="mt-6 flex items-center justify-between bg-white/5 border border-white/10 p-4 rounded-xl">

      <a
        href={shortUrl}
        target="_blank"
        rel="noreferrer"
        className="text-blue-400 hover:underline truncate"
      >
        {shortUrl}
      </a>

      <button
        onClick={copy}
        className="ml-3 text-white hover:text-blue-400 transition"
      >
        <FaCopy />
      </button>

    </div>
  );
}

export default ResultCard;