import React, { useState } from "react";
import { saveURL } from "./storage";
import { Link } from "react-router-dom";

export default function ShortenerPage() {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [message, setMessage] = useState("");
  const [shortLink, setShortLink] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      new URL(url);
    } catch {
      setMessage("Invalid URL format!");
      return;
    }

    const result = saveURL(url, parseInt(validity) || 30, shortcode);

    if (!result.success) {
      setMessage(result.message);
    } else {
      setShortLink(window.location.origin + "/" + result.data.code);
      setMessage("Short URL created successfully!");
    }
  };

  return (
    <div className="container">
      <h2>React URL Shortener (Vite)</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Long URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <input
          type="number"
          placeholder="Validity in minutes (default 30)"
          value={validity}
          onChange={(e) => setValidity(e.target.value)}
        />
        <input
          type="text"
          placeholder="Custom Shortcode (optional)"
          value={shortcode}
          onChange={(e) => setShortcode(e.target.value)}
        />
        <button type="submit">Shorten</button>
      </form>
      {message && <p>{message}</p>}
      {shortLink && (
        <p>
          Short URL: <a href={shortLink}>{shortLink}</a>
        </p>
      )}
      <Link to="/stats">Go to Statistics</Link>
    </div>
  );
}
