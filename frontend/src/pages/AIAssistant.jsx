import { useState } from "react";
import ReactMarkdown from "react-markdown";

import { getAIRecommendations } from "../api/aiApi";

const AIAssistant = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!question.trim()) {
      setError("Please enter a question.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnswer("");

      const response = await getAIRecommendations(question);

      setAnswer(
        response.recommendation ||
          response.answer ||
          response.message ||
          "No recommendation was returned.",
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to get a recommendation. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="checkout-page">
      <h1>AI Pet Assistant</h1>

      <p>Need help choosing products for your pet? Ask our AI Assistant!</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="question">Your Question</label>

        <textarea
          id="question"
          rows="4"
          placeholder="Example: What food do you recommend for my cat?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Thinking..." : "Get Recommendation"}
        </button>
      </form>

      {error && <p className="auth-error">{error}</p>}

      {answer && (
        <div className="ai-response">
          <h2>AI Recommendation</h2>

          <ReactMarkdown>{answer}</ReactMarkdown>
        </div>
      )}
    </section>
  );
};

export default AIAssistant;