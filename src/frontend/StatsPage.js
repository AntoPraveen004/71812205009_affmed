import React from "react";
import { getURLs } from "./storage";
import { Link } from "react-router-dom";

export default function StatsPage() {
  const urls = getURLs();

  return (
    <div className="stats-card">
      <h2>URL Statistics</h2>
      <table className="stats-table">
        <thead>
          <tr>
            <th>Short URL</th>
            <th>Original URL</th>
            <th>Created At</th>
            <th>Expires At</th>
            <th>Clicks</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((u) => (
            <tr key={u.code}>
              <td>{window.location.origin + "/" + u.code}</td>
              <td>{u.originalUrl}</td>
              <td>{new Date(u.createdAt).toLocaleString()}</td>
              <td>{new Date(u.expiresAt).toLocaleString()}</td>
              <td>{u.clicks}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
      <Link to="/">⬅ Back to Shortener</Link>
    </div>
  );
}
