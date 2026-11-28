# Say something.

> A launch for Tall Talk, a game your chat builds word by word. The game doesn't exist, and neither does its studio. Agents generated all of it: the idea, the words, the pictures, the films and the sound.

![An empty chat box at night, a cursor blinking in it. Somebody says hi, and the cursor climbs out onto the word.](say-something/first-hi.mp4)

## One line of brief

Luca's brief for these campaigns was the only human input:

> "fully generate each project page by page with the same workflow [...] i expect you to go creative. overkill creative. whenever a video animation is needed, go flat animation, but in the style of each story you wanna tell."

The territory came with the task: a game launch. An invented game, an invented studio, the whole launch.

The first thing generated was the direction file. Everything below follows it.

```yaml
# direction file: the first thing generated
campaign: Say something.
game: Tall Talk, a co-op platformer
studio: Slow Mode, invented like the game
insight: every streamer remembers the first hi
idea: the first word is the first step
play: one climbs, everyone else types
words: every word falls in as a platform
hero: the caret, who never says anything
world: night at the bottom, morning at the top
audience: people who stream and chat; small chats first
tone: warm, quick, a little cheeky; never mean
palette:
  night: "#120f2e"
  morning: "#ffefbd"
  caret: "#ffffff"
  chat: [ff4d6d, ff9e2c, ffd23f, 3ddc97,
         2ec4ff, 8f7bff, ff7ac8]
type:
  display: Anybody; its axes are the physics
  CAPS: 900, expanded. stone: heavy, flat
  lowercase: 700, normal. wood: light, bumpy
  logo: TALL set tall, TALK set heavy
  text: Atkinson Hyperlegible Next
motion: flat 2D at 120 BPM; things land on the beat
rules:
  - the copy is level geometry: it gets climbed
  - chat in the art never praises the game
  - no reviews, no counts, no wishlists
  - no real brands, streamers or platforms
  - three flashes a second, at most
```

## The first hi

Everyone who has streamed knows the empty chat. You talk for weeks to nobody.

Then somebody types hi. It's the first thing you stand on.

## Tall Talk

Tall Talk is a co-op platformer. One of you climbs. Everyone else types, and every word typed falls into the level as something to stand on.

A streamer climbs what their chat says. On a couch, one player types and the other jumps. Alone, time slows while you type.

You play the caret, the blinking cursor from the chat box. It's the only one in the game that never says anything.

The night rises from below and covers the old messages. Keep climbing. Up is morning.

![Key art: a mountain of chat rising into the sunrise, the caret leaping off the summit, the last word still falling.](say-something/key-art.jpg)

## The logo is a level

One variable typeface, Anybody, carries the identity. Its width and its weight are the game's physics.

TALK is set at its widest and heaviest. TALL is set at its narrowest, as wide as TALK, so it stands twice as tall. The caret stands on the T.

![The identity: the logo on the chat box, the studio's snail, fourteen sky bands and seven chat colours, the width axis, the app icon and the caret's poses.](say-something/identity.jpg)

The studio is Slow Mode, named after the chat setting. Its mark is a snail whose shell is a speech bubble, typing forever.

## The blink

Eight weeks out, the studio would stop talking. Its avatars turn into a caret. One billboard shows an empty chat box.

The caret doesn't blink like a cursor. It's Morse code: SAY HI. The first person to decode it and say hi in the studio's chat would start the reveal, an hour later.

![The teaser: a city at night, one billboard, an empty chat box. The caret blinks SAY HI in Morse code.](say-something/blink.mp4)

## The trailer

Somebody says hi to an empty chat. The cursor climbs out of the box onto the word. Then everybody talks, and the trailer's own lines fall into the level. Every one of them gets climbed.

![The reveal trailer, 62 seconds, with sound. The caret climbs from the night into the morning, then the logo lands like a word.](say-something/trailer.mp4)

The music and every sound are code too, synthesised on the picture's timeline. A lowercase word lands as a note from the chord of the moment. A CAPS word lands as a thump on its root.

## WORDS HAVE WEIGHT

CAPS are stone: heavy, flat, fast to fall. Lowercase is wood: light, and bumpy where the letters rise. The rest does what it looks like.

- `!` is a spring.
- `?` is a hook.
- `...` hangs in the air for a moment, like a pause.
- `lol` holds you for a second, then laughs too hard.
- `brb` slides away, and comes back.
- `first` always ends up at the bottom.

From the reveal to launch, the rules would be the social campaign: one word a day, one square post each.

![Six posts from the series, one material each, looping: the spring, the hook, the pause, the laugh, the brb and the stone.](say-something/glossary.mp4)

Every material is a line in a text file, so modders could add their own from day one.

## The store page

The store page says what the game is, and nothing it can't back: no reviews, no counts, no price.

![The store page, in the mock-up: the trailer and four frames from it, the capsule, the pitch, three ways to play, and a box to type into.](say-something/store.jpg)

On the studio's own site, the page has a box. Type a word and it falls into the picture, in your colour.

## Small chats first

Keys would go out in order of audience, smallest chat first. The game is built for a few people typing, and a hi means the most in an empty chat.

## The Tallest Talk

Launch day would be one tower, built for 24 hours by 24 small streams. Each streamer climbs what their own chat builds, then hands the top to the next stream, an hour later, in the next time zone.

![The launch-day poster: The Tallest Talk. 24 hours, 24 small streams, one tower, an hour to a stream.](say-something/tallest-talk.jpg)

When the day ends, the tower freezes and ships in every copy as a level.

==Every word stays.==

## The plan

The weeks count back from launch day.

| When | Where | What |
| --- | --- | --- |
| 8 to 6 weeks out | The studio's channels, one billboard | The blink: a caret for an avatar, SAY HI in Morse |
| 6 weeks out | The studio's channel, an online showcase | The trailer, an hour after the first hi |
| 6 weeks to launch | Social, daily | Words have weight: one material a day |
| 6 weeks out | The studio's site | The store page, and its box |
| 3 weeks out | Streamers | Keys, smallest chats first |
| 1 week out | The studio's chat | Sign-ups for 24 one-hour slots |
| Launch day | 24 small streams | The Tallest Talk |
| The day after | Every copy of the game | The launch tower, as a level |
| 2 weeks after | Modders | materials.txt, and their materials in a free update |

Nothing here ran. There's no budget line: any number would be invented.

## How it was made

```logic
LUCA                        AGENTS

one line of brief ────────▶ the builder: a territory
                            │ a game launch
                            ▼
                            creative director
                            │ the direction file first
                            ▼
                            canvas pages, a synth
                            │ rendered frame by frame
                            ▼
                            stills, films, this page
```

| Record | Value |
| --- | --- |
| Human input | Luca's brief, one line, quoted above |
| Wall clock, from brief to live | 2 h 03 min |
| Agents' time | 1 h 39 min (one creative director: 96 min to make it, 3 min to check the build) |
| Agents' tokens | 592,726 |

The builder's own tokens aren't metered, so they aren't in the count.

Every frame, still and sound re-renders from the code in [scripts/campaigns/say-something](https://github.com/stubfx/portfolio/tree/main/scripts/campaigns/say-something): one page per film or still, a render script and a synth.

---

Fully generated campaign. Tall Talk and Slow Mode are invented. [index](../index.md)
