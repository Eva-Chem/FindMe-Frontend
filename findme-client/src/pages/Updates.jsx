import { useEffect, useState } from "react";

function Updates() {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUpdates() {
      try {
        const res = await fetch("http://localhost:5000/api/updates");
        const data = await res.json();
        setUpdates(data);
      } catch (err) {
        console.error("Error fetching updates:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchUpdates();
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Community Updates</h1>

      {loading && <p>Loading updates...</p>}

      {!loading && updates.length === 0 && <p>No updates available yet.</p>}

      <div className="space-y-4">
        {updates.map((update) => (
          <div
            key={update.id}
            className="border rounded-lg p-4 shadow-sm bg-white"
          >
            <h2 className="font-semibold">{update.title}</h2>
            <p className="text-gray-700 mt-1">{update.description}</p>
            <p className="text-xs text-gray-500 mt-2">
              Posted on: {new Date(update.created_at).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Updates;
