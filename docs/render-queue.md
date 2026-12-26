# Render queue for [local]

Written by the lead session on 26 Dec 2026. All 24 PRs below passed the lead's contact-sheet review,
have `origin/main` merged in and `npm run check` at 0 errors with the soundtrack at -16 LUFS.
None has been rendered yet. Work top to bottom; tick a row when its clip is on the release.

## Per city

```bash
git fetch origin claude/<slug> && git checkout claude/<slug> && git pull
npm ci            # only if package-lock.json changed
npm run check
npm run render:<slug> && npm run encode -- <slug>
```

- `encode` must print `all checks passed` (check_render: luma step ≤ 8, darkest frame > 35). Do not upload a clip that failed.
- Upload `renders/<slug>.mp4` to the `renders` release as `<slug>_look_social.mp4` (gh release upload renders ... --clobber).
- Then comment on the PR: `[local] rendered, check_render passed, uploaded <slug>_look_social.mp4` and tick the row here.
- **If check_render fails:** fix it in that city's data only (`src/cities/<slug>/`), never in `src/engine/`.
  Usual fixes: sink or fade the cover hero over longer, make bright water or gilt matte (roughness ≥ 0.5), turn the engine fireworks off in city data.
  Re-run check + render + encode, commit to the same branch as stamp44101, push, and note the fix in the PR comment.
- Do not merge. The owner says "merge" after he has seen the clips; the lead then merges #112–#135 in order.

## Queue

| | PR | City | Branch | Render | Status |
|---|---|---|---|---|---|
| 1 | #112 | อ่างทอง | `claude/angthong` | `npm run render:angthong && npm run encode -- angthong` | ☐ |
| 2 | #113 | แม่ฮ่องสอน | `claude/maehongson` | `npm run render:maehongson && npm run encode -- maehongson` | ☐ |
| 3 | #114 | กระบี่ | `claude/krabi` | `npm run render:krabi && npm run encode -- krabi` | ☐ |
| 4 | #115 | มุกดาหาร | `claude/mukdahan` | `npm run render:mukdahan && npm run encode -- mukdahan` | ☐ |
| 5 | #116 | ระนอง | `claude/ranong` | `npm run render:ranong && npm run encode -- ranong` | ☐ |
| 6 | #117 | สิงห์บุรี | `claude/singburi` | `npm run render:singburi && npm run encode -- singburi` | ☐ |
| 7 | #118 | สระแก้ว | `claude/sakaeo` | `npm run render:sakaeo && npm run encode -- sakaeo` | ☐ |
| 8 | #119 | ชัยภูมิ | `claude/chaiyaphum` | `npm run render:chaiyaphum && npm run encode -- chaiyaphum` | ☐ |
| 9 | #120 | สตูล | `claude/satun` | `npm run render:satun && npm run encode -- satun` | ☐ |
| 10 | #121 | ชัยนาท | `claude/chainat` | `npm run render:chainat && npm run encode -- chainat` | ☐ |
| 11 | #122 | นครนายก | `claude/nakhonnayok` | `npm run render:nakhonnayok && npm run encode -- nakhonnayok` | ☐ |
| 12 | #123 | พัทลุง | `claude/phatthalung` | `npm run render:phatthalung && npm run encode -- phatthalung` | ☐ |
| 13 | #124 | อุทัยธานี | `claude/uthaithani` | `npm run render:uthaithani && npm run encode -- uthaithani` | ☐ |
| 14 | #125 | มหาสารคาม | `claude/mahasarakham` | `npm run render:mahasarakham && npm run encode -- mahasarakham` | ☐ |
| 15 | #126 | นนทบุรี | `claude/nonthaburi` | `npm run render:nonthaburi && npm run encode -- nonthaburi` | ☐ |
| 16 | #127 | ชุมพร | `claude/chumphon` | `npm run render:chumphon && npm run encode -- chumphon` | ☐ |
| 17 | #128 | อำนาจเจริญ | `claude/amnatcharoen` | `npm run render:amnatcharoen && npm run encode -- amnatcharoen` | ☐ |
| 18 | #129 | ปราจีนบุรี | `claude/prachinburi` | `npm run render:prachinburi && npm run encode -- prachinburi` | ☐ |
| 19 | #130 | ยะลา | `claude/yala` | `npm run render:yala && npm run encode -- yala` | ☐ |
| 20 | #131 | นราธิวาส | `claude/narathiwat` | `npm run render:narathiwat && npm run encode -- narathiwat` | ☐ |
| 21 | #132 | หนองบัวลำภู | `claude/nongbualamphu` | `npm run render:nongbualamphu && npm run encode -- nongbualamphu` | ☐ |
| 22 | #133 | ปทุมธานี | `claude/pathumthani` | `npm run render:pathumthani && npm run encode -- pathumthani` | ☐ |
| 23 | #134 | กรุงเทพมหานคร | `claude/bangkok` | `npm run render:bangkok && npm run encode -- bangkok` | ☐ |
| 24 | #135 | สมุทรสาคร | `claude/samutsakhon` | `npm run render:samutsakhon && npm run encode -- samutsakhon` | ☐ |

After this queue the series has all 77 provinces. Old clips rendered before engine fix #111 (white paddy squares) should be re-rendered from `main` when there is time; that is a separate queue.
