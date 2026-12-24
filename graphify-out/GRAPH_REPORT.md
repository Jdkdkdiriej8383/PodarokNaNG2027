# Graph Report - PodarokNaNG2027  (2026-12-24)

## Corpus Check
- Corpus is ~19,649 words - fits in a single context window. You may not need a graph.

## Summary
- 94 nodes · 96 edges · 19 communities (10 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Core application logic
- GitHub Actions deploy
- Frontend sections and views
- Girl profiles and gifts
- Audio and celebration
- Deploy secrets config
- Playlist player internals
- Mini-games module
- New Year countdown
- Christmas tree lights
- Fortune predictions
- Product documentation
- Games entry point
- Firebase hosting config
- Simon memory game
- Snow cleanup game
- Snow catch game
- Closing message
- CSS animations

## God Nodes (most connected - your core abstractions)
1. `GIFT_CONFIG` - 8 edges
2. `initPlayer()` - 6 edges
3. `Celeb (New Year animation)` - 6 edges
4. `with` - 5 edges
5. `CSS design tokens` - 5 edges
6. `steps` - 4 edges
7. `initCountdown()` - 4 edges
8. `renderGirlPage()` - 4 edges
9. `renderList()` - 4 edges
10. `initPlayer (winter playlist)` - 4 edges

## Surprising Connections (you probably didn't know these)
- `README documentation` --documents--> `GIFT_CONFIG`  [EXTRACTED]
  README.md → app.js
- `Admin panel (Telegram WebApp)` --controls--> `Celeb (New Year animation)`  [EXTRACTED]
  admin.html → app.js
- `Celebration overlay (cuclok chimes)` --controlled_by--> `Celeb (New Year animation)`  [EXTRACTED]
  index.html → app.js
- `Gift intro overlay` --triggers--> `Celeb (New Year animation)`  [EXTRACTED]
  index.html → app.js
- `CSS design tokens` --styles--> `Hero section (shared intro)`  [EXTRACTED]
  styles.css → index.html

## Import Cycles
- None detected.

## Communities (19 total, 9 thin omitted)

### Community 0 - "Core application logic"
Cohesion: 0.13
Nodes (15): agePageUrl(), Celeb, DASHA_TRACKS, DashaPlayer, FX, initHubCards(), initMarquee(), initRouter() (+7 more)

### Community 1 - "GitHub Actions deploy"
Cohesion: 0.18
Nodes (10): runs-on, jobs, deploy, name, on, push, workflow_dispatch, permissions (+2 more)

### Community 2 - "Frontend sections and views"
Cohesion: 0.20
Nodes (10): Design direction, initCountdown, initRouter (hash-based routing), initTree (Christmas tree), renderGirlPage, Games modal overlay, Girl personal view, Hero section (shared intro) (+2 more)

### Community 3 - "Girl profiles and gifts"
Cohesion: 0.25
Nodes (9): README documentation, Age restriction page (16+), initHubCards, GIFT_CONFIG, Dasha (Даша), Kira (Кира), Sofa (Софа), Vika (Вика) (+1 more)

### Community 4 - "Audio and celebration"
Cohesion: 0.36
Nodes (8): Admin panel (Telegram WebApp), Celeb (New Year animation), DashaPlayer (16-track player), FX (snow/confetti canvas), initPlayer (winter playlist), Celebration overlay (cuclok chimes), Gift intro overlay, Playlist section (shared)

### Community 5 - "Deploy secrets config"
Cohesion: 0.25
Nodes (8): steps, name, uses, with, channelId, firebaseServiceAccount, projectId, repoToken

### Community 6 - "Playlist player internals"
Cohesion: 0.53
Nodes (5): initPlayer(), load(), playTrack(), renderList(), syncPlayBtn()

### Community 7 - "Mini-games module"
Cohesion: 0.40
Nodes (4): Games, SimonGame, SnowCleanupGame, SnowGame

### Community 8 - "New Year countdown"
Cohesion: 0.83
Nodes (4): initCountdown(), pad(), showNewYear(), tick()

### Community 9 - "Christmas tree lights"
Cohesion: 1.00
Nodes (3): initTree(), lightBulb(), updateUI()

## Knowledge Gaps
- **21 isolated node(s):** `initCountdown`, `initTree (Christmas tree)`, `initRouter (hash-based routing)`, `initPredictions`, `Games (three mini-games)` (+16 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 48 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `GIFT_CONFIG` connect `Girl profiles and gifts` to `Core application logic`, `Frontend sections and views`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **What connects `initCountdown`, `initTree (Christmas tree)`, `initRouter (hash-based routing)` to the rest of the system?**
  _21 weakly-connected nodes found - possible missing edges._
- **Should `Core application logic` be split into smaller, more focused modules?**
  _Cohesion score 0.12631578947368421 - nodes in this community are weakly interconnected._
- **Why does `renderGirlPage` connect `Frontend sections and views` to `Girl profiles and gifts`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._