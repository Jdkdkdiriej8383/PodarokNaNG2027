import json
from graphify.build import build_from_json
from graphify.cluster import score_all
from graphify.analyze import god_nodes, surprising_connections, suggest_questions
from graphify.report import generate
from graphify.export import to_json
from pathlib import Path

extraction = json.loads(Path('graphify-out/.graphify_extract.json').read_text(encoding="utf-8"))
detection  = json.loads(Path('graphify-out/.graphify_detect.json').read_text(encoding="utf-8"))
analysis   = json.loads(Path('graphify-out/.graphify_analysis.json').read_text(encoding="utf-8"))
INPUT_PATH = Path('graphify-out/.graphify_root').read_text(encoding="utf-8-sig").strip()

G = build_from_json(extraction, root=INPUT_PATH, directed=False)
communities = {int(k): v for k, v in analysis['communities'].items()}
cohesion = {int(k): v for k, v in analysis['cohesion'].items()}
tokens = {'input': extraction.get('input_tokens', 0), 'output': extraction.get('output_tokens', 0)}

labels = {
    0: "Core application logic",
    1: "GitHub Actions deploy",
    2: "Frontend sections and views",
    3: "Girl profiles and gifts",
    4: "Audio and celebration",
    5: "Deploy secrets config",
    6: "Playlist player internals",
    7: "Mini-games module",
    8: "New Year countdown",
    9: "Christmas tree lights",
    10: "Fortune predictions",
    11: "Product documentation",
    12: "Games entry point",
    13: "Firebase hosting config",
    14: "Simon memory game",
    15: "Snow cleanup game",
    16: "Snow catch game",
    17: "Closing message",
    18: "CSS animations",
}

questions = suggest_questions(G, communities, labels)

report = generate(G, communities, cohesion, labels, analysis['gods'], analysis['surprises'], detection, tokens, INPUT_PATH, suggested_questions=questions)
Path('graphify-out/GRAPH_REPORT.md').write_text(report, encoding="utf-8")
Path('graphify-out/.graphify_labels.json').write_text(json.dumps({str(k): v for k, v in labels.items()}, ensure_ascii=False), encoding="utf-8")
wrote = to_json(G, communities, 'graphify-out/graph.json', community_labels=labels)
if not wrote:
    print('ERROR: refused to shrink graphify-out/graph.json')
print('Report updated with community labels')
