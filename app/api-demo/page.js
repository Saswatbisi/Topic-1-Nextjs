'use client';

import { useState, useEffect } from 'react';
import FeatureCard from '../components/FeatureCard';

export default function ApiDemo() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/features')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response error');
        }
        return res.json();
      })
      .then((resData) => {
        setData(resData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load features payload:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="title">API Fetching Sandbox</h1>
      <p className="desc">
        This view displays cards dynamically requested from our local route handler 
        <code>/api/features</code>.
      </p>

      {loading ? (
        <div className="loaderWrapper">
          <div className="loader"></div>
          <div className="loaderText">Hydrating dynamic records from endpoint...</div>
        </div>
      ) : (
        <div className="grid">
          {data.map((item) => (
            <FeatureCard 
              key={item.id}
              tag={item.tag}
              title={item.title}
              desc={item.desc}
            />
          ))}
        </div>
      )}
    </div>
  );
}
