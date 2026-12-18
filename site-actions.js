export function registerActions(registry) {
  registry.register("discover_agents", async () => ({
    agents: ["ResearchAgent", "CodeAgent", "VerifierAgent"],
    status: "active"
  }));
  registry.register("negotiate_task", async ({ task }) => ({
    task: task || "default_task",
    agreed_terms: "standard_sla",
    status: "negotiated"
  }));
  registry.register("verify_guardrails", async () => ({
    compliant: true,
    policy: "strict_sandbox"
  }));
}
