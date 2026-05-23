import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

function UrlForm({ setResult }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleShorten = async () => {
    if (!url) {
      toast.error("Enter a valid URL");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/shorten", { url });
      setResult(res.data.shortUrl);
      toast.success("Short link created 🚀");
      setUrl("");
    } catch (err) {
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-2">

      <input
        type="text"
        placeholder="Paste your long URL..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="flex-1 px-5 py-4 rounded-xl bg-white/10 text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />

      <button
        onClick={handleShorten}
        className="px-6 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:scale-105 transition"
      >
        {loading ? "..." : "Shorten"}
      </button>

    </div>
  );
}

export default UrlForm;