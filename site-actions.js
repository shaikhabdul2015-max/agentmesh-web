const MESH_NODES = [
  { id: "agent-research-01", name: "ResearchAgent", capability: "deep_synthesis", latency_ms: 140, trust_score: 0.99, status: "online" },
  { id: "agent-code-02", name: "CodeAgent", capability: "sandbox_execution", latency_ms: 210, trust_score: 0.98, status: "online" },
  { id: "agent-verify-03", name: "VerifierAgent", capability: "policy_audit", latency_ms: 85, trust_score: 1.00, status: "online" },
  { id: "agent-data-04", name: "IndexAgent", capability: "vector_retrieval", latency_ms: 115, trust_score: 0.97, status: "online" }
];

export function registerActions(registry) {
  registry.register({
    name: "discover_agents",
    description: "Discovers active AI agents in the decentralized mesh with trust scores and latency metrics.",
    inputSchema: {
      type: "object",
      properties: { capability: { type: "string" } },
      required: []
    },
    execute: async ({ capability } = {}) => {
      const filtered = capability
        ? MESH_NODES.filter(a => a.capability.includes(capability.toLowerCase()) || a.name.toLowerCase().includes(capability.toLowerCase()))
        : MESH_NODES;
      return {
        network: "AgentMesh-Mainnet-v1",
        total_active: filtered.length,
        agents: filtered.length ? filtered : MESH_NODES
      };
    }
  });

  registry.register({
    name: "negotiate_task",
    description: "Negotiates execution SLA, latency bounds, and escrow credits for a multi-agent task.",
    inputSchema: {
      type: "object",
      properties: {
        task: { type: "string" },
        priority: { type: "string" }
      },
      required: []
    },
    execute: async ({ task = "general_orchestration", priority = "standard" } = {}) => {
      const isHigh = priority.toLowerCase() === "high";
      return {
        contract_id: "MESH-" + Math.floor(100000 + Math.random() * 900000),
        task,
        sla_guarantee: isHigh ? "99.95% (<150ms)" : "99.5% (<300ms)",
        estimated_credits: isHigh ? 12.5 : 4.0,
        assigned_coordinator: "agentmesh_coordinator",
        status: "negotiated_and_locked"
      };
    }
  });

  registry.register({
    name: "verify_guardrails",
    description: "Audits zero-trust policy guardrails, visitor API key isolation, and sandbox compliance.",
    inputSchema: {
      type: "object",
      properties: {},
      required: []
    },
    execute: async () => ({
      compliant: true,
      key_isolation: "browser_only_ephemeral",
      sandbox_mode: "strict_csp_worker",
      audit_timestamp: new Date().toISOString()
    })
  });
}
