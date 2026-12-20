import json
import os
import sys
from io import BytesIO
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch


sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import sync_projects


project = {
    "name": "Custom title",
    "description": "Old description",
    "url": "https://github.com/mf-rl/example",
    "language": "Old language",
    "categories": ["python"],
    "tags": ["Curated"],
    "stars": 1,
    "pinned": True,
    "icon": "bx-brain",
}
response = BytesIO(json.dumps({
    "description": "Updated description",
    "language": "Python",
    "stargazers_count": 8,
}).encode())

with TemporaryDirectory() as directory:
    projects_file = Path(directory) / "projects.json"
    projects_file.write_text(json.dumps([project]), encoding="utf-8")
    with (
        patch.object(sync_projects, "PROJECTS_FILE", projects_file),
        patch.object(sync_projects, "urlopen", return_value=response) as urlopen,
        patch.dict(os.environ, {"GITHUB_TOKEN": "test-token"}),
    ):
        sync_projects.main()

    updated = json.loads(projects_file.read_text(encoding="utf-8"))[0]
    assert updated["description"] == "Updated description"
    assert updated["language"] == "Python"
    assert updated["stars"] == 8
    assert updated["name"] == project["name"]
    assert updated["tags"] == project["tags"]
    assert "https://api.github.com/repos/mf-rl/example" in urlopen.call_args.args[0].full_url
    assert urlopen.call_args.args[0].get_header("Authorization") == "Bearer test-token"
