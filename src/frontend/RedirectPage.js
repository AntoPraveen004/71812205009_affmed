import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getURLs, logClick } from "./storage";

export default function RedirectPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const urls = getURLs();
    const entry = urls.find((u) => u.code === code);

    if (!entry) {
      alert("Short URL not found!");
      navigate("/");
      return;
    }

    if (new Date(entry.expiresAt) < new Date()) {
      alert("This URL has expired!");
      navigate("/");
      return;
    }

    logClick(code);
    window.location.href = entry.originalUrl;
  }, [code, navigate]);

  return <p>Redirecting...</p>;
}
