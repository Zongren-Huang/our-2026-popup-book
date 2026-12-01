---
project: 《2026 的我们》 pop-up book
origin: Claude (status note). George's answers are in "Director Plan - Questions for George"
updated: 2026-12-01
---

# 00 Start Here

## Where the project is (rule 5a order)

| Step | Content |
|---|---|
| Goal | A digital pop-up book for 曲奇, a Christmas gift, sent as a link, read on a Windows laptop |
| Question that we must answer | Which moments go in the book, and what does she see and do in each scene |
| What the answer needs | George's memories, the papercraft kit, George's figure art |
| What we did | Draft director plan. Question sheet, answered in part. Scene 1 (5月1日) built two times |
| Problem that we found | Build 1 had no paper look ("low effort"). Cause: only `SKILL.md` was in the folder, not the kit |
| Change | Cloned the full kit (`papercraft-kit/`) and built scene 1 again on its template |
| What the change solved | Paper material, layered prints, dusk light, tilt-shift lens. George's figures are in the scene |
| What is open | See "Open points" |

## Files

| File | What it is |
|---|---|
| `Director Plan - Questions for George.md` | George's answers: the events, peaks, looks, gift date |
| `book/index.html`, `book/scene1.js` | Scene 1 on the kit. Current work |
| `book/figures/sheet.jpeg` | Copy of George's figure sheet. The scene cuts the figures out when it loads |
| `figure_references.jpeg` | George's figure sheet (source) |
| `papercraft-kit/` | Clone of github.com/xikhar/papercraft (MIT). Not changed |
| `prototype/index.html` | Old grey-box test. Kept, not in use |
| `.claude/launch.json` | Local server for the preview, port 8765. Open `/book/` |

## Decisions that George made

- The number of events is George's decision. Not fixed at 12, not one for each month.
- Default: one pop-up for each event. A peak gets more than one in one setting.
- Peaks: the first meeting (April 27 on Bumble, first date May 1) and the Japan trip. Third peak UNKNOWN.
- The Tokyo confession is a setup. The last page asks "愿意继续做我的女朋友吗", and "不愿意" cannot be selected.
- 奶油 (the cupcake toy from Orlando) is the object that returns.
- Claude does not draw the people. George supplies figure art.
- Text is Chinese only. He calls her 曲奇. She calls him 乔治.

## Open points

| Point | Status |
|---|---|
| Book frame and page turn | NOT DONE. The kit shows a world from inside, with no page edge |
| Scenes 2 and later (Lake Geneva, Japan, Shanghai and 成都, the hard moment, LA, birthdays, Orlando, Thanksgiving, Christmas) | NOT DONE |
| Photo of 友情客串 | UNKNOWN. The shop front in scene 1 is generic |
| Location of "Lake Geneva" | To check with George before the place name is printed |
| Clothes | The figure sheet and the question sheet do not agree. The scene uses the sheet |
| Life (smoke, moths), sound, density (95 cards, the skill asks for 100 to 250) | NOT DONE |
| Kit check script `measure.py` | NOT RUN. Read its code first |
| Captions | Placeholders. George writes them |
| How to send the book as a link | NOT DECIDED |

## Log

### 2026-12-01, session 1

| What | Result |
|---|---|
| Read `AGENTS.md` (version 1.2) and the folder | Done |
| Template for the plan | Picture book storyboard, Shawna J.C. Tenney, https://taralazar.com/2016/10/06/every-picture-book-author-should-make-a-storyboard/ |
| Blind solver on the book structure | Agreed on time order and an open December. Disagreed on the unit (16 months against 12 moments). George then decided the count himself |
| Grey-box test of scene 1, plain three.js | Worked, 17 cards. George rejected the look |
| Looked at the author's gallery | Large gap. Cause: kit missing |
| `npx skills add xikhar/papercraft` | Did not install (3 tries by George, cause UNKNOWN). Replaced by `git clone` into `papercraft-kit/`, with George's approval |
| Scene 1 on the kit | 95 cards, build about 2.5 s, no page errors. Rise order checked by numbers: street 1 s, 串店 3 s, 网吧 5 s, KTV 8 s |
| Figures | Cut from George's sheet in the page (white paper removed), placed with the kit's `imageCard`. 3/4 views at the 串店, side views face to face at the KTV |
| What broke | (1) Preview server did not start on the first try. (2) Screenshots of a hidden pane are old frames, so numbers are the check for motion. (3) `Image.decode()` did not return in a background tab; replaced with `fetch` + `createImageBitmap`. (4) An enclosed gap in a drawn piece printed as blank paper; legs now open to the base. (5) Python has no Pillow on this computer |
