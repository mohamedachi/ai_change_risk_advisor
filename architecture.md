# Architecture — Change Risk Advisor
- Inputs: Change Request, CMDB dependencies, historical change outcomes, vendor advisories.
- Processing: Vectorized RAG retrieval + risk model scoring; Gemini used to synthesize textual explanations.
- Outputs: Risk score, recommended window, conversational explanation in Virtual Agent, and approval actions.
- Orchestration: n8n fetches external advisories and triggers reruns when CI map changes.
