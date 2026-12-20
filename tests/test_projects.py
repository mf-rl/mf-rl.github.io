import json
from pathlib import Path


projects = json.loads((Path(__file__).parents[1] / "projects.json").read_text(encoding="utf-8"))
required = {"name", "description", "url", "language", "categories", "tags", "icon"}

assert isinstance(projects, list) and projects
assert all(required <= project.keys() for project in projects)
assert all(project["url"].startswith("https://") for project in projects)
assert all(isinstance(project["categories"], list) and isinstance(project["tags"], list) for project in projects)
