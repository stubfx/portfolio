# Direction as code.

> One file, written once, plays a whole campaign while the agency sleeps. A fully generated campaign.

The file, the words, the pictures, the films and this page were all made by agents. The only human input was two lines from Luca:

> "direction as code should change and i expect you to go creative. overkill creative."

![The method in 25 seconds: the direction file runs through the tracker bar one line a beat, and each line, as it passes, builds its part of the campaign on the right. Flat animation, drawn by code from the file.](direction-as-code/roll.mp4)

## The roll

A player piano needs no pianist. Someone punches a paper roll once, then goes home. The piano plays it in an empty room, all night, the same way every time.

A direction file is that roll. The brand, the problem, the idea, the audience, the tone, the colours, the type and the rules, in one short file that people and machines can both read.

It comes first, and everything else is played from it. Here an agent wrote it from Luca's two lines. In an agency, the art director would write it, or correct the draft, before going home.

```yaml
# direction.yaml: written first, before anything
# else. An agent wrote it from Luca's two lines.
# Every picture and film below was played from it.

story: >-
  A player piano. Someone punches the roll
  once and goes home. The piano plays it all
  night, the same way every time.

example:
  brand: Volume, a library that lends instruments
  problem: a library is where you learn to be quiet
  idea: turn the library's oldest sign around
  rule: every piece leads with the sign

audience: >-
  people who never learned an instrument,
  because it cost too much or the walls
  were thin

tone: loud, warm, a little cheeky, never a lecture

palette:
  paper: "#F1E9D6"   # the roll
  ink: "#17140F"     # the holes
  red: "#E8412C"
  blue: "#2B4BE0"
  brass: "#F5B400"
  pink: "#F7A1C4"

type:
  display: Anybody, black, expanded
  voice: Instrument Serif, italic
  code: DM Mono

motion: flat 2D, 120 bpm, every move on a beat

never: gradients, shadows, photos, 3D

checks:
  - every pixel is one of the six colours,
    or the edge between two
  - nothing flashes more than three times a second
  - every headline stands 6 px tall on a poster
    64 px wide
```

## The piano

```logic
PERSON                      AGENTS

a brief
│
▼
direction file ───────────▶ words
▲                           │ the line, the plan
│                           ▼
│                           pictures
│                           │ identity, posters
│                           ▼
│                           film
│                           │ 20 s at 120 bpm
│                           ▼
│                           checks
│                           │ every rule
│                           ▼
└── the read ◀───────────── the campaign
    one line changed
```

Each part reads the whole file. Nobody hands a mood board to the next. The colours, the type and the beat come from the file, so the pieces match without anyone matching them.

The holes in the roll are the routing: each line is punched for the parts that act on it. On this page one agent played every part, in order. In an agency, each part would be its own agent, all of them working through the night.

## What it played

The worked example is a campaign for Volume, a public library that lends instruments. The library is invented, like everything on this page.

A library is where you learn to be quiet. Volume turns its oldest sign around: **Please make noise.**

![Volume's identity: the name with a volume knob for its O, the knob from 0 to 10, the six colours as books on a shelf, the three typefaces, the sign and the stamp.](direction-as-code/identity.jpg)

Instruments are lent like books: three weeks, renewable, free with a library card. The posters ask for one the way you would ask for a book.

![Three posters, three volumes: a tuba, a drum and a flute, each asked for politely, each under the sign.](direction-as-code/posters.jpg)

![In place: the library's front with the sign three storeys tall, and the tuba poster in the bus shelter outside.](direction-as-code/street.jpg)

![The film, 20 seconds at 120 bpm: the sign turns around, the shelves give up four instruments, the slip is stamped three times, a block of flats starts to play, and the knob goes up.](direction-as-code/spot.mp4)

![The library card, its number punched like a roll, and the due slip, stamped three times.](direction-as-code/card.jpg)

![Six squares for the feed: Shh is out of print, the sign, the overdue stamp, the drum, volume four, and the knob turned up.](direction-as-code/social.jpg)

The launch would run for four weeks.

| When | Where | What |
| --- | --- | --- |
| Week 1 | The library's front | The sign, turned around, three storeys tall |
| Weeks 1 to 4 | Bus shelters near schools | One volume a week: the tuba, the drum, the flute |
| Weeks 1 to 4 | The feed | The film first, then the squares |
| Week 4 | The library's steps | An open rehearsal: borrow it, play it there |

## A wrong note

The first posters sold instruments. The idea, the sign turned around, was a line in the footer.

You can't fix a note while the piano plays it. The fix went into the roll: one line added to the file, then every piece played again.

```
  idea: turn the library's oldest sign around
+ rule: every piece leads with the sign
```

![Volume one, before and after: the first pass, then the same poster played from the file as it stands now. Same piano, same words.](direction-as-code/redirect.jpg)

==Fix the roll, not the note.==

## The checks

The last lines of the file are rules a machine can check. A script reads them and checks every master: the colours pixel by pixel, the films frame by frame, the headlines at the size of a thumbnail.

Its first runs found two more wrong notes. Coloured fringes in the small type, from the browser's sub-pixel smoothing: that fix went into the piano. Then two headlines stood 5.52 and 5.97 px tall on a poster 64 px wide, under the file's own rule. That fix went into the file:

```
-  display: Anybody, black, extra-expanded
+  display: Anybody, black, expanded
```

The last run, on the masters on this page:

```
checks: 3 rules from direction.yaml, on masters/

1. every pixel is one of the six colours, or the edge between two
                    exact   edges  strays
   card.png        98.19%   1.80%  0.012%
   identity.png    98.41%   1.59%  0.000%
   posters.png     98.59%   1.41%  0.004%
   redirect.png    98.89%   1.11%  0.001%
   rolls.png *     98.68%   1.32%  0.000%
   social.png      98.54%   1.46%  0.007%
   street.png      99.09%   0.91%  0.001%
   roll.mkv **     97.49%   2.50%  0.013%
   spot.mkv **     99.21%   0.78%  0.008%
   * against its four files  ** every 15th frame
   ok: worst 0.013% (allowed 0.1%)

2. nothing flashes more than three times a second
   roll.mkv        at most 1 a second, 25 s
   spot.mkv        at most 2 a second, 20 s
   ok: limit 3

3. every headline stands 6 px tall on a poster 64 px wide
   poster-1        7.0 px  A tuba, please.
   poster-2        6.6 px  A drum, please.
   poster-3        7.0 px  A flute, please.
   ok: at least 6 px
```

## Another roll

Same piano, same words. Here only the palette and the display type change.

![Volume one played from four direction files: this page's, then three more where only the palette and the display type were changed.](direction-as-code/rolls.jpg)

Each of [the campaigns](../index.md#generated) started the same way, from its own file.

## How it was made

| What | How much |
| --- | --- |
| Human input | Luca's brief, two lines: "direction as code should change and i expect you to go creative. overkill creative." |
| Wall clock, from brief to live | 2 h 35 min |
| Agents' time | 1 h 58 min (one creative director: 111 min to make it, 7 min to check the build) |
| Agents' tokens | 536,347 |
| Not counted | The builder's own tokens: the main session isn't metered |

The night, as the agent logged it:

```
20:01  brief in: two lines from Luca, and the method to show
20:34  type chosen from the open shelf: Anybody, Instrument Serif, DM Mono
20:36  the story: a player piano; the worked example: Volume, a library that lends instruments
20:39  direction.yaml written; words.yaml, the words pass, written from it
20:44  the piano (index.html, engine.js) reads the file and draws
20:45  three posters, first pass (rolls/v1.yaml still plays it)
20:45  the read: the posters sell instruments, but the idea, the sign turned around, is a footnote
20:47  redirect: one line added to direction.yaml (example.rule: every piece leads with the sign); posters played again
21:03  identity, card, street, social, the two films, and three other rolls through the same piano
21:05  the checks pass found coloured fringes in small text (sub-pixel anti-aliasing): fixed in the piano, every piece played again
21:18  the headline check measured a poster laid out again at 64 px, not the real one scaled down: fixed in the check
21:19  the checks failed two headlines (5.52 and 5.97 px on a poster 64 px wide): redirect, one line in the file, the display type from extra-expanded to expanded; every piece played again
21:30  every master played from the file; the checks pass: all three rules ok
21:46  this page: the roll in the room, holes punched from the file, a tracker bar that lights them; proofed at 360 to 2560 px
21:49  handed to the builder: the page, its world, the masters and their sources
22:03  the alignment check: the roll film's table set inside a 4:3 crop, so the homepage card holds the whole campaign; the film played again, the checks pass
```

Every picture and film on this page is drawn by code from `direction.yaml`, in a browser, frame by frame. The sources sit in `scripts/campaigns/direction-as-code/`: change a line of the file and play it again.

---

A fully generated campaign: an invented library, with no client. [index](../index.md)
