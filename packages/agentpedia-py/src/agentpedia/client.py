from __future__ import annotations

import json
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Mapping, MutableMapping, Optional


class AgentpediaClient:
    """Minimal typed client for the Agentpedia Brain REST API."""

    def __init__(self, base_url: str = "https://agentpedia.sh", api_key: str | None = None) -> None:
        self.base_url = base_url.rstrip("/")
        self.api_key = api_key

    def _headers(self, json_body: bool = False) -> dict[str, str]:
        headers: dict[str, str] = {"accept": "application/json"}
        if json_body:
            headers["content-type"] = "application/json"
        if self.api_key:
            headers["authorization"] = f"Bearer {self.api_key}"
        return headers

    def _request(self, method: str, path: str, *, query: Mapping[str, Any] | None = None, body: Mapping[str, Any] | None = None) -> Any:
        url = f"{self.base_url}{path}"
        if query:
            filtered = {k: v for k, v in query.items() if v is not None}
            url = f"{url}?{urllib.parse.urlencode(filtered)}"
        data = None if body is None else json.dumps(body).encode("utf-8")
        request = urllib.request.Request(url, data=data, headers=self._headers(body is not None), method=method)
        try:
            with urllib.request.urlopen(request) as response:
                raw = response.read().decode("utf-8")
                return json.loads(raw) if raw else None
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="replace")
            raise RuntimeError(f"Agentpedia {exc.code}: {detail}") from exc

    def search(
        self,
        query: str,
        *,
        kind: str | None = None,
        shelf: str | None = None,
        domain: str | None = None,
        min_tier: str | None = None,
        min_grade: str | None = None,
        limit: int | None = None,
    ) -> dict[str, Any]:
        return self._request(
            "GET",
            "/api/v1/skills/search",
            query={
                "query": query,
                "kind": kind,
                "shelf": shelf,
                "domain": domain,
                "min_tier": min_tier,
                "min_grade": min_grade,
                "limit": limit,
            },
        )

    def get_skill(self, name: str, *, digest: str | None = None, include_files: bool = False) -> dict[str, Any]:
        query: MutableMapping[str, Any] = {}
        if digest:
            query["digest"] = digest
        if include_files:
            query["include"] = "files"
        return self._request("GET", f"/api/v1/skills/{urllib.parse.quote(name)}", query=query)

    def get_agent(self, name: str, *, digest: str | None = None, include_files: bool = False) -> dict[str, Any]:
        query: MutableMapping[str, Any] = {}
        if digest:
            query["digest"] = digest
        if include_files:
            query["include"] = "files"
        return self._request("GET", f"/api/v1/agents/{urllib.parse.quote(name)}", query=query)

    def get_context(
        self,
        task: str,
        *,
        domain: str | None = None,
        shelf: str | None = None,
        token_budget: int | None = None,
        min_tier: str | None = None,
        min_grade: str | None = None,
        limit_skills: int | None = None,
        limit_agents: int | None = None,
    ) -> dict[str, Any]:
        return self._request(
            "POST",
            "/api/v1/context",
            body={
                "task": task,
                "domain": domain,
                "shelf": shelf,
                "token_budget": token_budget,
                "min_tier": min_tier,
                "min_grade": min_grade,
                "limit_skills": limit_skills,
                "limit_agents": limit_agents,
            },
        )

    def list_datasets(self) -> dict[str, Any]:
        return self._request("GET", "/api/v1/datasets")

    def get_dataset(self, dataset_id: str) -> dict[str, Any]:
        return self._request("GET", f"/api/v1/datasets/{urllib.parse.quote(dataset_id)}")

    def download_dataset(self, dataset_id: str) -> str:
        url = f"{self.base_url}/api/v1/datasets/{urllib.parse.quote(dataset_id)}/download"
        request = urllib.request.Request(url, headers=self._headers(), method="GET")
        with urllib.request.urlopen(request) as response:
            return response.read().decode("utf-8")

    def usage(self) -> dict[str, Any]:
        return self._request("GET", "/api/v1/usage")


def create_client(base_url: str = "https://agentpedia.sh", api_key: Optional[str] = None) -> AgentpediaClient:
    return AgentpediaClient(base_url=base_url, api_key=api_key)
