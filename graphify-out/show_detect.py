import json
from pathlib import Path

d = json.loads(Path('graphify-out/.graphify_detect.json').read_text(encoding='utf-8'))
print(f'Total files: {d["total_files"]}')
print(f'Total words: {d.get("total_words", 0)}')
print(f'Skipped sensitive: {d.get("skipped_sensitive", [])}')
for cat, files in d.get('files', {}).items():
    print(f'  {cat}: {len(files)} files')
    for f in files[:5]:
        print(f'    - {f}')
