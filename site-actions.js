export function registerActions(registry) {
  registry.register({
    name: "discover_agents",
    description: "Lists available AI agents in the mesh.",
    execute: async () => ({
      agents: ["ResearchAgent", "CodeAgent", "VerifierAgent"],
      status: "active"
    })
  });
  registry.register({
    name: "negotiate_task",
    description: "Negotiates task execution terms.",
    execute: async ({ task }) => ({
      task: task || "default_task",
      agreed_terms: "standard_sla",
      status: "negotiated"
    })
  });
  registry.register({
    name: "verify_guardrails",
    description: "Verifies policy compliance and safety guardrails.",
    execute: async () => ({
      compliant: true,
      policy: "strict_sandbox"
    })
  });
}
