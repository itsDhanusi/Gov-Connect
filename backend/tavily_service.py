import os
import requests

TAVILY_SEARCH_URL = "https://api.tavily.com/search"

OFFICIAL_DOMAINS = [
    "gov.in",
    "nic.in",
    "tn.gov.in",
    "pmkisan.gov.in",
    "scholarships.gov.in",
    "pmjay.gov.in",
    "mudra.org.in",
    "penkalvi.tn.gov.in",
]

CATEGORY_KEYWORDS = {
    "students": "student scholarship higher education India",
    "farmers": "farmer agriculture welfare subsidy India",
    "women": "women welfare self employment scheme India",
    "senior": "senior citizen pension welfare scheme India",
    "employment": "skill training employment loan scheme India",
    "general": "housing healthcare food security scheme India",
}


def _build_query(query: str, category: str = "all", state: str = "all", level: str = "all") -> str:
    parts = [query.strip()] if query and query.strip() else ["government scheme"]

    if category and category != "all":
        parts.append(CATEGORY_KEYWORDS.get(category, category))

    if level and level != "all":
        parts.append(f"{level} government")

    if state and state != "all":
        parts.append(state)

    parts.append("eligibility benefits documents official")
    return " ".join(parts)


def search_schemes(
    query: str,
    category: str = "all",
    state: str = "all",
    level: str = "all",
    max_results: int = 6,
) -> dict:
    api_key = os.getenv("TAVILY_API_KEY", "").strip()
    if not api_key:
        return {
            "ok": False,
            "error": "TAVILY_API_KEY is not configured on the backend.",
            "results": [],
        }

    payload = {
        "api_key": api_key,
        "query": _build_query(query, category, state, level),
        "search_depth": "basic",
        "max_results": max_results,
        "include_domains": OFFICIAL_DOMAINS,
    }

    try:
        response = requests.post(TAVILY_SEARCH_URL, json=payload, timeout=15)
        response.raise_for_status()
        data = response.json()
    except requests.RequestException as exc:
        return {
            "ok": False,
            "error": f"Tavily search request failed: {exc}",
            "results": [],
        }

    raw_results = data.get("results", [])
    normalized = []

    for idx, item in enumerate(raw_results):
        url = item.get("url", "")
        domain_lower = url.lower()
        inferred_level = "State" if ".tn.gov.in" in domain_lower or "tamil" in domain_lower else "Central"

        normalized.append(
            {
                "id": f"tavily-{idx + 1}",
                "name": item.get("title", "Government Scheme"),
                "desc": item.get("content", "Official guidance available via source link."),
                "category": category if category != "all" else "general",
                "level": inferred_level,
                "state": "Tamil Nadu" if ".tn.gov.in" in domain_lower else "All India",
                "link": url,
                "score": item.get("score", 0),
                "source_type": "official_web",
            }
        )

    return {
        "ok": True,
        "query": payload["query"],
        "results": normalized,
    }