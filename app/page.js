import FeatureCard from './components/FeatureCard';

export default function Home() {
  return (
    <div>
      <section className="hero">
        <h1 className="title">Introduction to Next.js</h1>
        <p className="subtitle">
          An interactive hands-on sandbox designed to explore core frontend fundamentals, 
          the rise of rendering frameworks, and Next.js 14 App Router structures.
        </p>
      </section>

      <div className="historyBlock">
        <h3>Why Frameworks Matter: A Brief History</h3>
        <p>
          The web evolved from static HTML files to highly interactive Single Page Applications (SPAs) 
          built using client-side React. However, shipping massive JavaScript bundles to the client 
          created performance lags and SEO crawl failures.
        </p>
        <p>
          Next.js solves these issues by shifting compilation logic back to the server, providing a 
          hybrid architecture where developers can combine static delivery (SSG) with dynamic 
          server response (SSR) and internal serverless API routes on a single canvas.
        </p>
      </div>

      <h2 className="sectionTitle">Core Curriculum Concepts</h2>
      <div className="grid">
        <FeatureCard 
          tag="HTML, CSS & JS"
          title="The Core Stack" 
          desc="HTML defines semantic layouts, CSS styles the aesthetics, and JavaScript brings components to life with interactive logic." 
        />
        <FeatureCard 
          tag="Next.js Core"
          title="File-Based Routing" 
          desc="Forget manual route files. Directories inside the '/app' folder automatically declare URL pathways, making site extension fluid." 
        />
        <FeatureCard 
          tag="Hybrid engine"
          title="SSR vs SSG Rendering" 
          desc="Generate pages at compile-time (SSG) for ultra-fast CDN delivery, or compile pages on-demand (SSR) to serve live dashboard states." 
        />
      </div>
    </div>
  );
}
