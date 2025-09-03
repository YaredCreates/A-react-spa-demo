import { useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function Home() {
  const { recordVisit } = useApp();

  useEffect(() => {
    recordVisit(); // Count visits when landing here
  }, [recordVisit]);

  return (
    <div className="container fade-enter fade-enter-active">
      <div className="card">
        <h1>Welcome 👋</h1>
        <p style={{marginTop:8}}>
          This is a tiny Single Page Application demonstrating{" "}
          <strong>React Router</strong> navigation, a shared{" "}
          <strong>Context</strong> (theme & visits), and a small
          route transition.
        </p>
        <ul style={{lineHeight:1.9, marginTop:10}}>
          <li>Fast navigation without full page reloads</li>
          <li>State is available across pages (try toggling theme)</li>
          <li>Minimal UI with a focus on clarity</li>
        </ul>
      </div>
    </div>
  );
}
