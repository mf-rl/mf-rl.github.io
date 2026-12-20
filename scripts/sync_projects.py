import json
import os
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit
from urllib.request import Request, urlopen


PROJECTS_FILE = Path(__file__).resolve().parents[1] / "projects.json"


def repository_api_url(repository_url):
    parsed = urlsplit(repository_url)
    if parsed.scheme != "https" or parsed.netloc != "github.com":
        raise ValueError(f"Expected a github.com HTTPS URL: {repository_url}")

    parts = [unquote(part) for part in parsed.path.strip("/").split("/")]
    if len(parts) != 2 or not all(parts) or any("/" in part for part in parts):
        raise ValueError(f"Expected a GitHub repository URL: {repository_url}")

    owner, name = parts
    if name.endswith(".git"):
        name = name[:-4]
    if not name:
        raise ValueError(f"Expected a GitHub repository URL: {repository_url}")
    return f"https://api.github.com/repos/{quote(owner, safe='')}/{quote(name, safe='')}"


def main():
    projects = json.loads(PROJECTS_FILE.read_text(encoding="utf-8"))
    if not isinstance(projects, list):
        raise TypeError("projects.json must contain an array")

    for project in projects:
        api_url = repository_api_url(project["url"])
        headers = {
            "Accept": "application/vnd.github+json",
            "User-Agent": "mf-rl-portfolio-project-sync",
        }
        token = os.environ.get("GITHUB_TOKEN")
        if token:
            headers["Authorization"] = f"Bearer {token}"
        request = Request(
            api_url,
            headers=headers,
        )
        with urlopen(request, timeout=30) as response:
            repository = json.load(response)

        project["description"] = repository.get("description") or ""
        project["stars"] = repository["stargazers_count"]
        if repository.get("language"):
            project["language"] = repository["language"]
        print(f"Synced {project['url']}")

    PROJECTS_FILE.write_text(
        json.dumps(projects, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
