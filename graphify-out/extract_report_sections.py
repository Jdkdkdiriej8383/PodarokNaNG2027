import re
from pathlib import Path

report = Path('graphify-out/GRAPH_REPORT.md').read_text(encoding='utf-8')
sections = re.split(r'\n## ', report)
for s in sections:
    first_line = s.split(chr(10))[0]
    if first_line in ('God Nodes', 'Surprising Connections', 'Suggested Questions'):
        print('## ' + s)
        print()
