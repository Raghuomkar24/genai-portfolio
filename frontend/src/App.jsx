import React, { useState } from "react";

function App() {
  const [skills, setSkills] = useState("");
  const [domain, setDomain] = useState("");
  const [goals, setGoals] = useState("");
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skills, domain, goals }),
      });

      const data = await response.json();
      if (data.ideas) {
        // If backend sends ideas as a string, split them into list
        if (typeof data.ideas === "string") {
          setIdeas(data.ideas.split("\n").filter(Boolean));
        } else {
          setIdeas(data.ideas);
        }
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>AI Project Idea Generator</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            placeholder="Your skills"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />
        </div>
        <div>
          <input
            placeholder="Domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />
        </div>
        <div>
          <input
            placeholder="Your goals"
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate Ideas"}
        </button>
      </form>

      <div style={{ marginTop: "20px" }}>
        <h2>Generated Ideas</h2>
        <ul>
          {ideas.map((idea, index) => (
            <li key={index}>{idea}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
