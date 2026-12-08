---
title: "A Blue Whale in Lego. Life Size. Inside SQL Server 2025."
mediumUrl: "https://medium.com/@trevor.dwyer/a-blue-whale-in-lego-life-size-inside-sql-server-2025-57d064796e0c"
subtitle: "27,265,263 bricks, 30 metres long, £7.8 million at LEGO's own prices, and it would take 3,156 days to build."
date: 2026-12-08T10:00:00.000Z
cover: "/blue-whale-in-lego/img/cover.jpg"
tags: ["SQL Server", "Lego", "Animation", "Blue Whale"]
era: "Today"
draft: false
---

![A life-size blue whale built in Lego one layer at a time while the camera flies round it, with yellow blubber, red muscle and a tan skeleton showing until the back closes over](/blue-whale-in-lego/img/flyaround.gif)
*525 layers, 27,265,263 bricks. The speck in the circle is a minifig, to scale.*

---

In [I Built My Head Out of Lego. Inside SQL Server 2025.](https://sqlartist.github.io/posts/i-built-my-head-out-of-lego-inside-sql-server-2025/) I loaded a 3D model of my head into SQL Server and had T-SQL turn it into bricks. In [Mind The Gap](https://sqlartist.github.io/posts/my-head-in-lego-mind-the-gap/) I gave it a skull and priced the lot at £1,009.

I said at the time that none of it was special to my head. The database doesn't know it's a head. Give it a different model and you get different bricks.

So the next model was a blue whale.

I do like to push things, and to go from one extreme to another. So the natural jump from building my head would be to build a body, wouldn't it? Well, no. There's no challenge there. It's just building another head, and there's no point. But go big, very big, and there's a challenge.

A full-size one. 30 metres long, at one stud to 8 mm, the size of a real brick. It has skin, blubber, muscle and a full skeleton, and every brick is placed and priced.

![The headline figures: 27,265,263 bricks, 339,004,074 studs, £7,783,559.25, 525 layers and 14 hours 3 minutes](/blue-whale-in-lego/img/numbers.jpg)
*The headline numbers.*

## I'd already guessed the answer

Before any of this ran I'd put a blue whale on my Lego zoo page with a back-of-an-envelope estimate beside it. Skin only: 1.7 million bricks and about £202,000. Everything inside: 28 million bricks, 238 million studs and £6.0 million.

## Why not just build a small one and multiply?

The first run was at 1/8 scale. A 3.75 metre whale, 34,418 bricks, done in under 22 seconds.

I could have built the small one and scaled the numbers up. Bricks go up roughly with the square for a hollow skin and the cube for a solid, so the answer would have been close.

I don't like cheating on any of my projects. I wanted the number you get by actually placing every brick of the real thing, so that's what the database had to do. The small scales were only tests.

| Scale | Length | Skin bricks | Price |
|---|---|---|---|
| 1/8 | 3.75 m | 34,418 | £4,603.04 |
| 1/4 | 7.5 m | 141,817 | £19,059.61 |
| 1/2 | 15 m | 497,735 | £73,268.48 |
| Life size | 30 m | 1,724,142 | £280,725.03 |

So the zoo page's 1.7 million was about right, and its £202,000 was £78,000 short.

## A whale with nothing in it

I couldn't find one whale model that had everything I needed. The best skin had no skeleton.

So the skeleton is actually another whale's skeleton, turned upside down and manipulated inside the blue whale until it sat where a skeleton should.

Both came from CGTrader. The blue whale is [Blue Whale Animated](https://www.cgtrader.com/3d-models/animal/mammal/blue-whale-animated) by goldenztuff. The skeleton started life as Whale Skeleton by strugglestories101.

Then both went through the same pipeline as my head: load the mesh, fire rays through it to find what's inside, colour the outside from the texture, merge the cells into the biggest bricks that fit.

![The finished life-size whale from above: 30 metres of Sand Blue, grey and black bricks](/blue-whale-in-lego/img/outside-top.jpg)
*From above. 1,724,142 bricks of skin, two bricks thick.*

The skeleton on its own came to 1,519,628 bricks and £388,238.13. It costs more than the skin because there's more of it. The skin is a shell two bricks thick. The bones are solid: 16 million cells against the skin's 10 million.

## What went wrong on the way up

My head or any human head should be about 4,000 to 8,000 bricks. But nothing prepared me for the monumental task this was going to be.

Just at the 1/4 scale I had a bad query that used 67 GB of memory. Fixed this and memory was fine after. The transaction log was full. I forgot to set it to simple mode.

The biggest issue and the biggest slow down was the laying of the bricks. I simply went round the model when it was just a head. That wasn't working this time, and looking forwards it would have been pretty boring to watch. So I went for a different fill algorithm and that did help quite a bit.

I checked that the new one lays exactly the same bricks as the old one:

```text
VERIFY Blue whale skin (0.125x life size)       34418   34418  0
VERIFY Blue whale skeleton (0.125x life size)    6524    6524  0
VERIFY Blue whale skin (0.25x life size)       141817  141817  0
VERIFY Blue whale skeleton (0.25x life size)    36933   36933  0
VERIFY Blue whale skin (0.5x life size)        497735  497735  0
VERIFY Blue whale skeleton (0.5x life size)    229944  229944  0
```

The last column is the number of bricks that differ. It has to be 0 every time.

## Everything inside

A hollow whale is 10 million cells. A solid one is 339,004,074. Writing 339 million rows into a table just to merge them into bricks would have taken too long and too much space, so the solid whale is never stored. The database keeps one row for each run of filled cells along a line through the body, about a million and a half of them, and works out the cells only when it needs them.

I'd been thinking about how a 3D printer does it: a full layer, then move up. So that's what the database does: 25 layers at a time, lay every brick in them, save, move up. If it stops, it carries on from the last layer it finished.

The colour of each cell comes from this. The first one that matches wins: skin, then bone, then muscle, then blubber.

```sql
COALESCE(v.ColourID,                                   -- it's skin: keep the skin's own colour
         IIF(k.X IS NOT NULL, @BoneColour, NULL),       -- it's part of the skeleton: Tan
         IIF(sp.deep = 1, @MuscleColour, @BlubberColour)) -- deep inside: Dark Red. Just under the skin: yellow
```

![The life-size whale cut lengthways down the middle, showing skin, a yellow band of blubber, dark red muscle and the spine](/blue-whale-in-lego/img/cutaway.jpg)
*Cut down the middle. The person on the left is 1.8 metres tall.*

![Six slices across the body from tail to head, beside a person for scale](/blue-whale-in-lego/img/slices.jpg)
*Six slices, tail to head. The two slivers in the middle are the flippers.*

### Notes

I haven't modelled the organs. There is no heart, no lungs, no intestines. I looked for a model of them and didn't find anything that wasn't clearly the insides of a blue whale. And because I found it, I decided to try to block it from my mind. So I just left it out.

The blubber is 15 cm thick. Real life is 3 to 35 cm. Where the organs would be, it's filled with muscle.

The mouth is lined with blubber. The rule is "the band under any skin is blubber", the model has its mouth open, and the inside of the mouth is skin. That's wrong for a real whale, but I left it.

The only stuffed blue whale in the world is in the Natural History Museum in Gothenburg, and dates back to 1865. It's not really stuffed though, is it, if you can walk in and have tea inside it. Not any more you can't. A couple were found having sex in there, and the jaws have been shut ever since, apart from special occasions.

![A close-up of the cut around the spine where the individual bricks can be seen](/blue-whale-in-lego/img/closeup-bricks.jpg)
*Close enough to see the bricks.*

## Checking before the long run

By this point it worked at 1/8, 1/4 and 1/2, and the estimate for the real thing was seven hours.

I would rather see what the output is going to look like than start a seven-hour job and have to run it again because it's all wrong. So the 1/4 whale got drawn first, sliced and from every side, straight from its bricks. That's how I found the mouth lining. I left the yellow as it was.

Then I started the life-size run.

```text
TIMING inside layers 0 to 24       127.7 s    2,360,717 cells
TIMING inside layers 100 to 124  2,156.5 s   19,077,618 cells
TIMING inside layers 325 to 349  4,943.2 s   23,679,296 cells
TIMING inside layers 500 to 524     67.8 s    1,006,524 cells
TIMING TOTAL                    50,553.5 s
```

It took 14 hours and 3 minutes, not seven. The middle of a whale is a lot wider than the ends, and the wide layers were much slower per cell than the small scales had suggested.

## How wrong was I?

| | Zoo page guess | SQL Server |
|---|---|---|
| Bricks | 28 million | 27,265,263 |
| Studs | 238 million | 339,004,074 |
| Price | £6.0 million | £7,783,559.25 |

The bricks were close. The studs were out by a hundred million and the price by £1.8 million.

A few other numbers from the run:

- 19,545,314 of the bricks are 2 × 8s. That's 72%. The inside is solid, so the big bricks fit.
- 17,116,542 bricks are Dark Red muscle that nobody would ever see.
- The skin inside the full whale is the same 1,724,142 bricks as the skin on its own, and the bones are the same 1,519,628.
- At 0.288 grams a stud it would weigh about 97.6 tonnes. [A real blue whale is 90 to 120](https://whalewatchwesternaustralia.com/the-anatomy-of-a-blue-whale). I worked that out from the stud count. Nobody has weighed it.

## The film

I tried a person for scale first. It looked rubbish. A minifig is better, and funnier, because against a 30 metre whale a 4 cm minifig is two pixels. So it gets a magnifying glass.

![The whale filling up layer by layer seen from the side, then the cutaway, then the skin](/blue-whale-in-lego/img/build_cutaway.gif)
*The same build from the side, cut down the middle.*

![The finished life-size whale from the side](/blue-whale-in-lego/img/outside-side.jpg)

## Who wants to fund this?

Of course no one will fund it, and I don't want to build it either.

£7.8 million of bricks, nearly all of them hidden, and 3,156 days to build. That is one person building non-stop at ten seconds a brick, 24 hours a day, with no sleep. 8.6 years. It will stay as a design in a database.

Mind you, this is the sort of project you think is a throwaway one-off, and five years later it turns up in a special hosted by James May where the thing is actually built.

However, as a joint venture from around the world, where any school can create its own little slice and add it in, it might become interesting. The skin on its own is 1,724,142 bricks and £280,725. Split between a thousand schools, that's a panel of about 1,700 bricks each, for roughly £280. The database knows where every panel goes and can print a parts list for each one.

It would need a frame inside. A wall two bricks thick and five metres tall won't hold itself up, and the database hasn't done any engineering. If you'd want a panel, tell me.

## One more

I don't know of any Lego project that's larger. The biggest one anybody has actually built, [according to Guinness](https://www.guinnessworldrecords.com/world-records/112374-largest-lego-sculpture-number-of-bricks), is Land Rover's Tower Bridge from 2016, at 5,805,846 bricks. The whale is 27 million, and it only exists in a database.

The only thing I know of that's bigger is the final project I'm working on.

I said there was one more Lego project in me and then I'm done with Lego for ever.

It's taller than the whale is long. It went through the same pipeline yesterday, at life size, with walls two bricks thick: 28,113,593 bricks, 121.7 metres, £3,659,915.15.

That's the next article.

I haven't shared the code for this one, because the whole experience was painful. If you do want it, just drop me a note and I'll send it over.

When I do stuff like this I almost immediately regret the decision. 14 hours, just to process something I'm certain never to use again.

Trevor (@sqlartist)
