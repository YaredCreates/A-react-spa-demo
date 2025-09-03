export default function About() {
  return (
    <div className="container fade-enter fade-enter-active">
      <div className="card">
        <h1>About This App</h1>
        <p style={{marginTop:8}}>
          Built for <strong>Internship Task 4</strong> (Level 2) to practice:
        </p>
        <ol style={{lineHeight:1.9, marginTop:10}}>
          <li>Routing with <code>react-router-dom</code></li>
          <li>State sharing with React Context</li>
          <li>Smooth transitions and a minimal design</li>
          <li>Deployment to Netlify or Vercel</li>
        </ol>
      </div>
    </div>
  );
}
