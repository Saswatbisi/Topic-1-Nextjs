'use client';

import { useState } from 'react';

export default function RoutingDemo() {
  const [activeTab, setActiveTab] = useState('rules');

  return (
    <div className="container">
      <h1 className="title">File-Based Routing Playground</h1>
      <p className="desc">
        This subpage is mapped directly from the path structure 
        <code>/app/routing-demo/page.js</code>.
      </p>

      <div className="box">
        <div className="tabs">
          <button 
            className={`tabBtn ${activeTab === 'rules' ? 'activeTab' : ''}`}
            onClick={() => setActiveTab('rules')}
          >
            Routing Conventions
          </button>
          <button 
            className={`tabBtn ${activeTab === 'links' ? 'activeTab' : ''}`}
            onClick={() => setActiveTab('links')}
          >
            Optimized Links
          </button>
        </div>

        {activeTab === 'rules' ? (
          <div className="tabContent">
            <h3>Folder-Based Mapping Rules</h3>
            <p>
              In Next.js, you define URL pathways by creating directories. For example, if you create 
              a directory called <code>/dashboard</code>, that matches the route <code>localhost:3000/dashboard</code>.
            </p>
            <p style={{ marginTop: '14px' }}>
              However, folders alone are not accessible by browsers. You MUST add a file named 
              <code>page.js</code> inside that folder to render the layout and UI of that specific page.
            </p>
          </div>
        ) : (
          <div className="tabContent">
            <h3>Client-side Navigation & Prefetching</h3>
            <p>
              Next.js provides a custom <code>&lt;Link&gt;</code> component (imported from <code>'next/link'</code>) 
              to enable seamless navigation between routes.
            </p>
            <ul>
              <li><strong>Zero Reloads:</strong> Updates only the page component nodes, preserving client-side React state.</li>
              <li><strong>Prefetching:</strong> Next.js automatically pre-fetches route bundles in the background when links appear in the viewport.</li>
              <li><strong>Performance:</strong> Transitions are near-instantaneous, improving web user experience.</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
