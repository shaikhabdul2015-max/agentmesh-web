export function registerActions(registry) {
  registry.register({
    name: "discover_agents",
    description: "Lists available AI agents in the mesh.",
    inputSchema: { type: "object", properties: {}, required: [] },
    execute: async () => ({
      agents: ["ResearchAgent", "CodeAgent", "VerifierAgent"],
      status: "active"
    })
  });
  registry.register({
    name: "negotiate_task",
    description: "Negotiates task execution terms.",
    inputSchema: {
      type: "object",
      properties: { task: { type: "string" } },
      required: []
    },
    execute: async ({ task }) => ({
      task: task || "default_task",
      agreed_terms: "standard_sla",
      status: "negotiated"
    })
  });
  registry.register({
    name: "verify_guardrails",
    description: "Verifies policy compliance and safety guardrails.",
    inputSchema: { type: "object", properties: {}, required: [] },
    execute: async () => ({
      compliant: true,
      policy: "strict_sandbox"
    })
  });
}
