# agentpedia (Python)

Unpublished typed client for the Agentpedia Brain REST API. Stdlib only.

```python
from agentpedia import create_client

brain = create_client()  # api_key="ap_live_..."
print(brain.search("profile a csv", limit=5))
print(brain.get_context("triage a failing CI log", token_budget=1800))
print(brain.list_datasets())
```

Install from this repo (editable):

```bash
pip install -e packages/agentpedia-py
```
