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

## Round 2 (28 Dec 2026)

[local]'s comments of 28 Dec were fixed in each city's data and pushed; every PR has a `[cloud] fixed` comment with stills, origin/main merged and `npm run check` at 0 errors. The lead checked each set of stills. Render every row not ✅, top to bottom; for 🔁 rows upload with `--clobber` to replace the old clip. #119 Chaiyaphum: please confirm frame 1030 is no longer black (the cloud render could not reproduce it).

## Round 3 (28 Dec 2026, afternoon)

All of [local]'s comments up to 07:50 UTC are fixed, and the lead checked each set of stills:
- finale lanterns or bursts placed behind the subject with the new `finaleAt` / `finaleSpread` (PR #136)
- the mirrored Buddha images (Ang Thong, Amnat Charoen, Narathiwat, Chai Nat)
- the camera light steps (Satun, Amnat Charoen)
- the one-frame pops (Sing Buri, Sa Kaeo)

Render every 🔁 row at the commit shown, with #136 applied, and upload with `--clobber`. The ✅ rows are final.
#136 (engine: finale culling plus `finaleAt`) waits for the owner's "merge" and should go in before the city PRs.

## Round 4 (28 Dec 2026, evening): mid-clip density

The owner asked for fuller middles in six cities ([local]'s comments at 10:08 UTC). Each city filled its empty middle seconds while keeping the cover, story, captions, years, beat times, soundtrack and finale. The lead checked every strip, folded in [local]'s follow-up notes, and each PR has a `[cloud]` comment with the strip. Render the 🔁 rows at the commit shown, with #136 applied, and upload with `--clobber`.

## Round 5 (28 Dec 2026, night)

[local] asked for one more density round on #112, #133, #134 and #135 (comments 13:04-13:10 UTC). Each city fixed its spots in city data only. The lead checked every strip, and [local] passed the stills for #112, #132, #133 and #134. Render the 🔁 rows at the commit shown, with #136 applied, and upload with `--clobber`. #135 still waits for [local]'s look at its v5 stills.

## Queue

| | PR | City | Branch | Render | Status |
|---|---|---|---|---|---|
| 1 | #112 | อ่างทอง | `claude/angthong` | `npm run render:angthong && npm run encode -- angthong` | 🔁 render `0f6cf67` (on #136, round 5; stills passed) |
| 2 | #113 | แม่ฮ่องสอน | `claude/maehongson` | `npm run render:maehongson && npm run encode -- maehongson` | ✅ on release (28 Dec) |
| 3 | #114 | กระบี่ | `claude/krabi` | `npm run render:krabi && npm run encode -- krabi` | ✅ on release (28 Dec, with #136) |
| 4 | #115 | มุกดาหาร | `claude/mukdahan` | `npm run render:mukdahan && npm run encode -- mukdahan` | ✅ on release (28 Dec) |
| 5 | #116 | ระนอง | `claude/ranong` | `npm run render:ranong && npm run encode -- ranong` | ✅ on release (28 Dec) |
| 6 | #117 | สิงห์บุรี | `claude/singburi` | `npm run render:singburi && npm run encode -- singburi` | 🔁 render `5e0a5d3` (on #136; the 07:39 clip is older) |
| 7 | #118 | สระแก้ว | `claude/sakaeo` | `npm run render:sakaeo && npm run encode -- sakaeo` | 🔁 render `dbc860a` (on #136; the 07:39 clip is older) |
| 8 | #119 | ชัยภูมิ | `claude/chaiyaphum` | `npm run render:chaiyaphum && npm run encode -- chaiyaphum` | ✅ on release (28 Dec) |
| 9 | #120 | สตูล | `claude/satun` | `npm run render:satun && npm run encode -- satun` | ✅ on release (28 Dec, with #136) |
| 10 | #121 | ชัยนาท | `claude/chainat` | `npm run render:chainat && npm run encode -- chainat` | ✅ on release (28 Dec, with #136) |
| 11 | #122 | นครนายก | `claude/nakhonnayok` | `npm run render:nakhonnayok && npm run encode -- nakhonnayok` | ✅ on release (28 Dec, with #136) |
| 12 | #123 | พัทลุง | `claude/phatthalung` | `npm run render:phatthalung && npm run encode -- phatthalung` | ✅ on release (28 Dec) |
| 13 | #124 | อุทัยธานี | `claude/uthaithani` | `npm run render:uthaithani && npm run encode -- uthaithani` | ✅ on release (28 Dec) |
| 14 | #125 | มหาสารคาม | `claude/mahasarakham` | `npm run render:mahasarakham && npm run encode -- mahasarakham` | ✅ on release (`509713d`, with #136, density round) |
| 15 | #126 | นนทบุรี | `claude/nonthaburi` | `npm run render:nonthaburi && npm run encode -- nonthaburi` | ✅ on release (28 Dec) |
| 16 | #127 | ชุมพร | `claude/chumphon` | `npm run render:chumphon && npm run encode -- chumphon` | ✅ on release (28 Dec, with #136) |
| 17 | #128 | อำนาจเจริญ | `claude/amnatcharoen` | `npm run render:amnatcharoen && npm run encode -- amnatcharoen` | ✅ on release (28 Dec, with #136) |
| 18 | #129 | ปราจีนบุรี | `claude/prachinburi` | `npm run render:prachinburi && npm run encode -- prachinburi` | ✅ on release (28 Dec) |
| 19 | #130 | ยะลา | `claude/yala` | `npm run render:yala && npm run encode -- yala` | ✅ on release (28 Dec) |
| 20 | #131 | นราธิวาส | `claude/narathiwat` | `npm run render:narathiwat && npm run encode -- narathiwat` | ✅ on release (28 Dec, with #136) |
| 21 | #132 | หนองบัวลำภู | `claude/nongbualamphu` | `npm run render:nongbualamphu && npm run encode -- nongbualamphu` | 🔁 render `7d64664` (on #136; stills passed) |
| 22 | #133 | ปทุมธานี | `claude/pathumthani` | `npm run render:pathumthani && npm run encode -- pathumthani` | 🔁 render `f4ba12f` (on #136, round 5; stills passed) |
| 23 | #134 | กรุงเทพมหานคร | `claude/bangkok` | `npm run render:bangkok && npm run encode -- bangkok` | 🔁 render `8e9c698` (on #136, round 5; stills passed) |
| 24 | #135 | สมุทรสาคร | `claude/samutsakhon` | `npm run render:samutsakhon && npm run encode -- samutsakhon` | 🔁 render `816cc3c` (on #136, round 5; stills not yet seen by [local]) |

After this queue the series has all 77 provinces. Old clips rendered before engine fix #111 (white paddy squares) should be re-rendered from `main` when there is time; that is a separate queue.
