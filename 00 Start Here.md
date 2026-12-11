---
project: 《2026 的我们》 pop-up book
origin: Claude (status note). George's answers are in "Director Plan - Questions for George"
updated: 2026-12-09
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
| Session 2 | Two pages now: a shell with page tabs and captions, and scene 2 (Lake Geneva) |
| Session 3 | Three pages: scene 3 (Japan) added. George's decision: the gift is BOTH the clickable book and a video; the clickable book comes first |
| Session 4 | George: one scene shows one setting, and things move all the time. The reference was studied again. The book is now 8 pages, one place for each page, with a moving camera |
| Session 5 | George: the places of one day belong on one connected map in one well; the camera travels between them. A new well opens only for a new outing. The book is now 5 pages |
| Session 7 | George: Japan is one well. The night in Tokyo is a scene: the camera pushes in, the two make small moves, speech bubbles. The book is now 3 pages |
| What is open | See "Open points" |

## Files

| File | What it is |
|---|---|
| `Director Plan - Questions for George.md` | George's answers: the events, peaks, looks, gift date |
| `Reference Study - Camera and Elements.md` | What the reference video does with the camera and its elements, and the 7 rules that we took from it |
| `book/index.html` | Opens the page named in the address (`/book/` = page 1, `/book/?p=2` = page 2, to `?p=3`) |
| `book/scene1.js` | 5月1日, page 1. One map: 串店, 网吧 and KTV in a row on one street. The two walk from one to the next and the camera goes with them |
| `book/scene2.js` | Lake Geneva, page 2. One map: the two ride the jet ski, come in to the dock and walk to the cabin |
| `book/scene3.js` | Japan, page 3. One map: 伊豆, 镰仓 and 东京 from left to right, a hill between each two. The two walk from one to the next; then the night scene in the room (`LINES`: the words in the bubbles) |
| `book/shell.js` | The list of pages (`PAGES`: file, place, caption), the paper table with the well, the red route and the tag, the two page tabs (also the arrow keys) |
| `book/film.js` | The camera (table, dive, a loop of shots, rise) and the movers: `walker`, `runner`, `drifter`, `poppers`, `blinker` |
| `book/figures.js` | Cuts the figures out of the sheet. All 8 views. Every scene imports it |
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
| Scene 2, Lake Geneva | BUILT, first pass. George has not seen it. Details are guesses: cabin look, a blue car, the film on the TV, kayak, fire pit |
| Page turn | Now: the camera rises to a paper table, the table slides along a red route, the next page loads. The next well shows only the ground colour of its page, not its scene |
| Poses | The sheet has 8 standing views. The two walk (hop), turn and stand. NOT POSSIBLE with this art: sit, hold hands, ride with bent legs, "she held my face" |
| Shots | All camera numbers are first values. George has not seen them. Debug: `?p=N&key=K` holds shot K, `key=-1` holds the table |
| Scene 3, Japan | BUILT, one map (session 7). George has not seen it. Guesses: the inn, the outdoor pool, Fuji, the tram, the Buddha and torii, the shop, the room's look, the city outside |
| Scenes 4 and later (Shanghai and 成都, the hard moment, LA, birthdays, Orlando, Thanksgiving, Christmas, the last question) | NOT DONE |
| The video | NOT STARTED, by George's order ("just make the clicking thing first"). Playwright and ffmpeg are installed on his PC for the kit's `capture.py`; it has not been run |
| Photo of 友情客串 | UNKNOWN. The shop front in scene 1 is generic |
| Location of "Lake Geneva" | To check with George before the place name is printed |
| Clothes | The figure sheet and the question sheet do not agree. The scene uses the sheet |
| Life (smoke, moths), sound, density (95 cards, the skill asks for 100 to 250) | NOT DONE |
| Kit check script `measure.py` | NOT RUN. Read its code first |
| Captions | Placeholders. George writes them |
| The words in the Tokyo bubbles (`LINES` in `scene3.js`) | The beats are George's (2026-12-11): she asks "do you have anything to say?", he stutters and is speechless from shyness, she says "I like you, let's date, 和我交往吧". Now: 曲奇 你有什么想说的吗？/ 乔治 啊…… / 乔治 我、我…… / 乔治 …… / 曲奇 我喜欢你。/ 乔治 ！/ 曲奇 和我交往吧！. George does NOT confess here (his question is the last page). The exact wording is still his to change |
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

### 2026-12-09, session 2

| What | Result |
|---|---|
| Clone on George's Windows PC | Works. `python -m http.server 8765` (there is no `python3` on this PC) |
| Book shell (`shell.js`) | Page list, caption strip, previous / next tabs, arrow keys. A tab folds the world flat, then loads the next page. Checked: page 2 to page 1 by the tab |
| Figures moved to `figures.js` | Scene 1 and 2 share it. The 4 new boxes (side and back views) were set by eye; the side views look right in scene 2, the back views are NOT USED and NOT CHECKED |
| Scene 2, Lake Geneva (`scene2.js`) | 4 sets rise in order: shore, lake (the two on one jet ski), cabin, dinner (寿喜烧 pot with steam, a film on the TV). Golden hour turns to dusk when the cabin stands. No page errors. All sets = 1 by `__sets()` |
| What broke | (1) `life.puffs` takes `[x, y, z]` or `{ object, offset }`, not a Vector3; it threw on every frame. (2) `fillLeaf` grows from its base, not its centre |
| Not done | Scene 1 problems stay (the KTV kiss is outside the sharp band). No sound. George has not reviewed scene 2 |

### 2026-12-09, session 3

| What | Result |
|---|---|
| George's decisions | The final gift is both a video and the clickable book. The clickable book is built first |
| Scene 3, Japan (`scene3.js`) | 4 sets rise in order: 伊豆 (spring with steam, inn, Fuji), 镰仓 (tram, 海鮮丼 shop, beer and two bowls, Buddha behind a torii, sea), 东京 (hotel room, city, tower), then the confession (side views face to face on the rug, a paper heart last). Golden hour turns to dusk when the room stands. No page errors. Fold and reopen by click checked by `__sets()` |
| Lens | Scene 3 is deep: dist 68 (the people are smaller than on pages 1 and 2) and `lens: { focusBand: 0.62, ramp: 0.5, maxBlur: 9 }`. Scene 1 got `lens: { focusBand: 0.5, ramp: 0.45, maxBlur: 12 }`; the KTV kiss is now sharp |
| Page turns | Checked: next tab 1 to 2, right arrow key 2 to 3 |
| Limit | "She held my face" is NOT shown: there is no such pose on the figure sheet. The two stand close, face to face |
| Installed on the PC | `pip install playwright`, `winget install Gyan.FFmpeg` (both free), for the video later |


### 2026-12-09, session 4

| What | Result |
|---|---|
| George's two points | One scene shows one setting. Things move all the time |
| Study of the reference | `Reference Study - Camera and Elements.md`. The video and its frames are not in this repository |
| One place for each page | 8 pages: 串店, 网吧, KTV, the lake, the cabin, 伊豆, 镰仓, 东京. A scene file builds only the place of its page. Tall street pieces between the reader and the place are left out |
| Camera (`film.js`) | 5 beats: table (1.5 s), dive (3.6 s, the cards rise), a loop of 5 shots (close and wide in turn, each one slow move), rise, slide. In close shots the two are about 30 % of the frame height (by eye, from screenshots) |
| Movement | The two walk in and meet (hop, roll, flip). 伊豆: they walk beside the pool, clouds pass Fuji. 镰仓: the tram comes, waits and goes, the crossing blinks, boats drift. 东京: taxis, small hearts when the two meet, day to dusk. The lake: the jet ski rides a loop with the two on it. The cabin: the film flickers, steam, day to dusk. 5月1日: a scooter passes, grill smoke, screens flicker, hearts at the KTV |
| Checked | All 8 pages load with no page error, all sets = 1 by `__sets()`. Left arrow key 5 to 4 with the table and the route. NOT CHECKED: the tabs by mouse, click to fold on the new pages, the speed on 曲奇's laptop (`roam: true` prints all cards at full quality) |
| Changed by this | The KTV sofa and table moved to the side (they hid the two). The printed wake of the jet ski is off (the jet ski moves) |
| What broke | A long shell here-document with JS quotes did not run; the tail was written to a file and joined |

### 2026-12-09, session 5

| What | Result |
|---|---|
| George's point | Things done on one day in one area are one map in one well. The camera moves from one place to the next. The same day does not open in a second well |
| The rule now | One well = one outing. Inside it the camera shows one place at a time (never all of them in one frame) and travels with the two. This corrects session 4, which gave each place its own well |
| 5月1日 (page 1) | 串店, 网吧 and KTV stand in a row on one street (the 网吧 and the KTV moved, so no place hides another). The two meet at the table, walk to the 网吧, walk to the KTV, the kiss and the hearts. The 网吧 and the KTV rise as the two come. After the story the camera loops at the KTV |
| Lake Geneva (page 2) | The two ride the loop for 28 s, the jet ski comes in beside the dock, they walk along the path to the pot. The cabin rises as they come ashore; the dusk comes as they walk |
| Japan (pages 3 to 5) | Not changed: three wells. George has not said if the trip is one map |
| `film.js` | A shot can wait (`until`) and name the caption (`cap`). `loopFrom`: the loop after the story. `walker` has `stops` (it waits at a point of its path until a condition) |
| Checked | Page 1 watched at 11 s, 31 s, 37 s and 63 s of the story: each place alone in the frame, the caption follows. Page 2 watched at 38 s and 47 s. Right arrow key 2 to 3. NOT CHECKED: click to fold and the story after it, pages 4 and 5 after this change (their code is the same), the speed on 曲奇's laptop |

### 2026-12-11, session 6

| What | Result |
|---|---|
| Jet ski | It showed its brown back when it turned around. It is now printed on both faces (`H.printed(..., { cross: true })` as the card's `materials`) |
| Cabin dinner | George stood behind the pot. The two now stand one at each end of the table, both in front of it; the two cushions moved to the middle |
| Checked | Page 2: the ride at 14 s (both directions), the arrival at the dock, the two at the pot, dusk. Click to fold and click to open on pages 1 and 2: all sets fold to 0, the story starts again from the first shot. Page 1: the walk from 串店 to 网吧 and from 网吧 to KTV (two places are in the frame while the two walk between them). Pages 4 and 5 load and play; right arrow key 4 to 5 |
| NOT CHECKED | The tabs by mouse; the speed on 曲奇's laptop |
| Open with George | Japan: three wells or one map. Extra poses (sitting, she holds his face). The third peak, the captions |

### 2026-12-11, session 7

| What | Result |
|---|---|
| George's decision | "japan should be one cricle". He also asked for the night in Tokyo as a scene: camera movement, zoom in, small moves of the two, speech bubbles |
| Japan (page 3) | One map, 168 wide: 伊豆 on the left, 镰仓 in the middle, 东京 on the right. A hill card stands over each end of the rail line; the tram runs between them. The two stand at the spring, walk by the shore to the table, then walk the road to the hotel. 镰仓 and 东京 rise as they come. Dusk comes on the road. The book is now 3 pages |
| The night scene | Starts each time the camera turns to the room (`enter` on the shot sets `night.t = 0`). She calls him, steps to him and says it; he jumps, has no words, steps to her and answers; they lean to each other; one heart on a wire and small hearts. 6 paper speech bubbles pop over the one who speaks (`K.bubble`). The camera: the room in the city, the rug, a push in, his face, the two, slowly back, the window, a crane up; then it loops from the room |
| `film.js` | A shot can have `enter`: a function called each time the camera turns to it |
| Checked | Watched: 伊豆, the walk by the shore, 镰仓 with the tram, the road at dusk, the room rising, the bubbles (readable, over the speaker, inside the frame), the lean, the hearts, the loop back to the room (the night starts again), click to fold and click to open (the story starts again at 伊豆). No page errors seen |
| Fixed on the way | The folded heart's wire lay across the rug (now hidden until it rises). The close shots cut the bubbles off (camera raised and moved back). The two heads overlapped at the end (they now stand further apart) |
| NOT CHECKED | The page turn 2 to 3 after this change; the table view of the wide map; the tabs by mouse; the speed on 曲奇's laptop (this page has the most cards) |
| Open with George | The real words for the bubbles. Extra poses (sitting, she holds his face). The third peak, the captions |

### 2026-12-11, session 7, later

| What | Result |
|---|---|
| Error by Claude | The night scene had George answer "我也喜欢你。" and step to her. George: "did you read my narrative? i dont think i confessed". His narrative says: he was very shy, she held his face and confessed instead. That is the setup for the last page |
| Fix | His answer line is gone. He stays where he is and has no words. She steps to him, says it, then comes right up to him and leans in; the hearts rise beside him (`MEET`) |
| 下一幕 | George clicked to go to the next place and it did not work (a click folds the page; the places changed only by the clock). Page 3 now has a 下一幕 button over the caption, also the down arrow key: the two leave for the next place at once and the camera goes with them (`skip` in `mountShell`, `film.cutTo`). The button hides at the last place. Pages 1 and 2 have it too (George: "other scness doesn't have the next button"): 串店 to 网吧 to KTV; the ride to the dock and the cabin |
| Checked | The next tab by mouse, page 2 to 3. 下一幕 on pages 1 and 2 through to the last place (the caption follows a few seconds late). 下一幕 two times: 伊豆 to 镰仓 to 东京. The new night: she is beside him, no answer bubble, hearts |

### 2026-12-11, session 7, the night as George told it

| What | Result |
|---|---|
| George's beats | "she first asks at the Tokyo scene, 'Do you have anything to say?' I stutter so I say, 'Ah, 我, 我, like me, me,' and I'm speechless because I'm just shy. You gotta show that I'm shy and then she pops up with, 'I like you, let's date, 和我交往吧'" |
| The night now | She asks. He stutters (he shakes, a paper drop by his head), has no words and turns his face away from her (the side view turns over). She hops to him, says 我喜欢你, he jumps and turns back, she comes right up and says 和我交往吧！, then the hearts. Times: `STUTTER, SHY, SHE_STEPS, HE_JUMPS, SHE_AGAIN, CLOSE` |
| Hearts | George: "The hearts are very ugly right now. Should be either gold or red. It can't be partial." Cause: each heart was two circles and a triangle in three paper layers, in mixed pinks, and at night only the top half glowed. Now every heart is one cut in one red (`hrt`, `RED`), with no glow (the lamp light turned red to orange). The heart on a wire is gone on pages 1 and 3: its pole stood between their faces |
| Checked | Watched on page 3: the question, the stutter with the drop, the turn away with ……, 我喜欢你, 和我交往吧！, red hearts. Page 1: red hearts at the KTV, no pole. Not checked: the ！ bubble by eye |
