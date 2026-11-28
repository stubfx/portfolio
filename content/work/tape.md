# TAPE

> A display typeface in twenty-six capitals. Every letter but L is cut, and every cut is the same width.

## Run the loop

In the drawing, each outline runs around its shape and closes where it began. A loop.

![TAPE in the font editor: every outline a closed loop of points. Black on the corners, orange along the curves, the baseline in green.](tape/drawing.png)

## Break the loop

TAPE cuts each loop open. Across a stem or through a counter, the cut keeps one width: the x marked on the title.

```logic
LETTER                      CUT

the outline
│ runs around the shape
│ and closes
▼
a loop ───────────────────▶ one cut, x wide
                            │ across a stem
                            │ or a counter
                            ▼
the pieces ◀────────────────┘
│ still read as the letter
▼
A to Z, L left whole
```

Uniform cut modulation ensures rhythmic spatial integrity.

## Typescale

- **100px** ABCDEFGHIJKLMNOPQRSTUVWXYZ
- **80px** ABCDEFGHIJKLMNOPQRSTUVWXYZ
- **60px** ABCDEFGHIJKLMNOPQRSTUVWXYZ
- **40px** ABCDEFGHIJKLMNOPQRSTUVWXYZ
- **20px** ABCDEFGHIJKLMNOPQRSTUVWXYZ

The cut is part of the outline, so it scales with the letter. At 20 px it is still open.

## A to Z

![A to P in the font editor, each letter with its advance width: I is the narrowest, at 204 units.](tape/a-to-p.png)

![Q to Z: W is the widest, at 1183 units. V, X and Y keep the tip of an arm as a piece of its own.](tape/q-to-z.png)

Some pieces turn into marks. The I and the J get a dot, like an i and a j: `I J`

L is the only letter left whole: `L`

==Push beyond the finish line.==

## That’s how you do it.

---

Academy project, AANT, BA in Art Direction. [index](../index.md)
