import React, { useState } from 'react';
// 1. Correct class name imported here
import { GoogleGenerativeAI } from '@google/generative-ai';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResponse('');

    try {
      // Hardcoded key as provided (Please secure this in a .env file later!)
      const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("API Key is missing.");
      }

      // 2. Initialize using the correct constructor signature
      const genAI = new GoogleGenerativeAI(apiKey);
      
      // 3. Get the correct generative model
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

      // 4. Pass the query string directly into generateContent
      const result = await model.generateContent(query);

      // 5. Extract the response text using the built-in .text() method
      setResponse(result.response.text());
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Gemini AI Assistant</h1>
        <p>Ask anything and get instant AI-powered answers.</p>
      </header>

      <main className="app-main">
        <form onSubmit={handleSubmit} className="query-form">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your query here..."
            rows="4"
            disabled={loading}
          />
          <button type="submit" disabled={loading || !query.trim()}>
            {loading ? (
              <span className="spinner"></span>
            ) : (
              'Submit Query'
            )}
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}

        {response && (
          <div className="response-container">
            <h3>Response:</h3>
            <div className="response-text">{response}</div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;