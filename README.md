![AgentMesh Web Preview](./Screenshot_20261226_083856_Chrome.jpg)
# AgentMesh Web — Open Agentic Web Node

**AgentMesh Web** is a compliant Open Agentic Web application designed for decentralized AI agent capability discovery, task negotiation, and strict policy guardrails.

* **Live Demo:** https://agentmesh-web-lime.vercel.app
* **Demo Video:** https://youtu.be/ckm7kbUzJ5s
* **Agent Manifest:** `/agent-manifest.json`
* **Agent Network:** `/agentmesh.network.json`

## Key Capabilities

* **`discover_agents`**: Lists active AI agents (`ResearchAgent`, `CodeAgent`, `VerifierAgent`) available in the mesh.
* **`negotiate_task`**: Negotiates task execution terms and standard SLAs between agents.
* **`verify_guardrails`**: Enforces strict sandbox policy compliance and visitor API key isolation (`api.otari.ai`).

## Conformance & Verification

This deployment passes all Open Agentic Web Stage 1 conformance checks (`M1`–`M5`, `N1`–`N11`, `F1`, `R1`, and `P1`–`P6`) via `conformance/check_site.mjs`.
## System Architecture

```mermaid
graph TD
    User([User / Client Agent]) --> Web[AgentMesh Web Node]
    
    subgraph Protocol & Discovery Layer
        Web -->|Reads| Manifest[agent-manifest.json]
        Web -->|Connects| MCP[agent-mcp.json]
        Web -->|Routes| Network[agentmesh.network.json]
    end
    
    subgraph Execution & Guardrails
        Network -->|Task Negotiation| Actions[site-actions.js]
        Actions -->|Safety Check| Guardrails[policies.html]
        Guardrails -->|Verified Output| Result([Sandbox-Verified Response])
    end
```

