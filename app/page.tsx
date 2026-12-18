'use client';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    if (!document.getElementById('agent-site-script')) {
      const s = document.createElement('script');
      s.id = 'agent-site-script';
      s.type = 'module';
      s.src = '/site.js';
      document.body.appendChild(s);
    }
  }, []);

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '24px', fontFamily: 'sans-serif', background: '#0f172a', color: '#f8fafc', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>AgentMesh Web</h1>
      <p style={{ color: '#94a3b8', marginBottom: '20px' }}>Decentralized AI Agent Marketplace for Capability Discovery, Negotiation & Policy Guardrails</p>
      
      <section id="assistant" style={{ background: '#1e293b', padding: '20px', borderRadius: '12px', border: '1px solid #334155' }}>
        <p id="assistant-status" role="status" style={{ color: '#38bdf8', marginBottom: '12px' }}>Connecting assistant...</p>
        <div id="agent-app">
          <div data-ns-slot="header"></div>
          <div data-ns-slot="agents"></div>
          <details style={{ margin: '12px 0' }}>
            <summary style={{ cursor: 'pointer', color: '#cbd5e1' }}>AI model settings</summary>
            <div data-ns-slot="settings"></div>
          </details>
          <div data-ns-slot="chat"></div>
        </div>
      </section>
    </main>
  );
}
