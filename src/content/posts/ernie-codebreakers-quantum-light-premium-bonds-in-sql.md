---
title: "Rebuilding Britain’s Quantum Lottery Machine in SQL"
mediumUrl: "https://medium.com/beyond-localhost/rebuilding-britains-quantum-lottery-machine-in-sql-854fa3c8dd64"
subtitle: "From Bletchley Park codebreakers and Tommy Flowers’ neon tubes to real quantum light from Canberra—running inside SQL Server and PostgreSQL."
date: 2026-12-07T22:00:00.000Z
cover: "/images/ernie/13-prizes-over-time.gif"
tags: ["Randomness", "Postgresql", "SQL", "Quantum", "History", "Mathematics"]
era: "Today"
draft: false
---

> **There's a Part 2.** In [Ten Glowing Marbles Picked a Millionaire (in SQL)](/posts/ten-glowing-marbles-picked-a-millionaire/), I step away from the computer. I build a Geiger counter, get hold of some uranium glass thought to be from the 1920s (Del Boy would have loved this deal), and build ERNIE's great-great-great-great-great-great-grandson, ERNIE 6, inside the database.

![ERNIE 1 as it looked in 1957: five grey Post Office equipment racks, with the control desk, clock and two telephones in front](/images/ernie/00-ernie1-3d.jpg)
*Meet ERNIE. This is the original, ERNIE 1 from 1957, rebuilt in 3D from the Science Museum's photographs of the real racks and an old press photo of the control desk. The racks survive, and they're at the Science Museum. What happened to the rest is unknown.*

*If you'd like the 3D model of ERNIE 1 as an OBJ file, send me a message using the form on my [Next page](/next/).*

I also found the man who helped rebuild Colossus at Bletchley Park and then made ERNIE his passion project, back when ERNIE was gathering dust in the Science Museum's basement. More on him later. I've seen both Colossus and ERNIE in person, many years ago.

## This time next month, we'll be millionaires

Every month in the UK, a machine called **ERNIE** picks the winners of the Premium Bonds. You lend the government your money, it pays no interest, and instead ERNIE picks numbers and some lucky person gets the **£1 million** jackpot. Nobody in my family has ever won more than £25. I've decided that's ERNIE's fault, and the only way to be sure is to build one.

I did actually trace some bonds I was given as a baby. I had no information except my family's address, and I have moved 10 times in 50 years. About five years ago I went to investigate and found that the older bond numbers have two fewer digits, which meant the online Premium Bond checker wouldn't take them. "Send us an enquiry." Normally I wouldn't have bothered, because that feeling of luck other people have, I never have. So I thought, why not. Many months later, I received a letter and a cheque for £100, telling me the matter was now closed and my account was settled. It genuinely felt like they were angry with me. (Sorry, ERNIE was angry with me.)

Looking back, I think I'd got it wrong. I hadn't bought those bonds myself, and I'd only ever thought of them like the lottery, as something you win. To them it was more like a bank account. I'd cashed it in, so as far as they were concerned, we had no more business with each other. Oh, how wrong they were.

Two months ago, I got an email from the people who run ERNIE: I had won again, and could I please get in touch or the money would be gone. I was so excited, I went straight to the site to fill in all the forms. But I had a niggling doubt. I checked the email address and, sure enough, a known scam. I have never once clicked on something I shouldn't have, and I have never clicked on an online advert either, but I came very close this time. Anyway, reported, and we move on.

Last time I promised quantum, and I had to simulate it. I've asked Microsoft and Nvidia for early access to anything quantum. Nothing. This time I managed it, but I had to go all the way round the world to do it.

By the end of this article, a database had fetched real quantum random numbers from a laboratory in Australia, tested them against RANDU, a random number generator IBM put out in the 1960s that turned out to be so bad it's now a warning on how NOT to do random, and used them to pick a Premium Bonds millionaire.

Onto the article.

---

## Premium Bonds, if you've never had one

Most people know the National Lottery. You pay £2, you pick six numbers, and on Saturday night a machine full of coloured balls drops six of them out. Match them all and you win the jackpot. Don't, and your £2 is gone.

*A side note: I remember watching the very first Lottery draw, in November 1994. Camelot, who ran it, were based in Watford, where I was living at the time, so it was extra interesting. Not that millions of pounds for free wasn't interesting enough. What I remember best is one of the early big winners on the news, a Sikh man. When he was interviewed on the news, the reporter said, "Gambling is frowned upon in your religion. Do you have anything to say about that?" He replied with what is possibly the greatest ever comeback from someone who had just become a multi-millionaire: "I'll never gamble again."*

Premium Bonds are a lottery too, but with two big differences.

1. **You don't lose your money.** You lend it to the government, £1 per bond. You can have it back whenever you like. Instead of paying you interest, the government puts the interest into a pot and gives it away as prizes.
2. **You don't pick any numbers.** Every £1 bond already has its own number printed on it. Have £100 in Premium Bonds and you have 100 numbers in every draw, every month, for as long as you keep them.

The prizes go from £25 up to two jackpots of **£1 million** every month.

And that's where the problem starts. The Lottery picks six balls out of 59. Premium Bonds have to pick millions of winning numbers out of billions of bonds, every month. You can't do that with balls in a machine on a Saturday night. You need a machine that can pick numbers fairly, fast, and in a way nobody can predict or cheat.

That machine is ERNIE.

---

## So what is ERNIE?

ERNIE, *Electronic Random Number Indicator Equipment*, was built in 1957 at Dollis Hill by Tommy Flowers and Harry Fensom. If Flowers rings a bell, it's because he spent the war building Colossus for Bletchley Park. And the whole point of ERNIE is that it doesn't calculate a random number with a formula, like `RAND()` does. It listens to something in nature that nobody can predict, and measures it.

---

## Five ERNIEs, one idea

There have been five ERNIEs over the years. Each one of them does the same job, only much quicker, and with much smaller hardware. Each has the same task: find, listen to or observe something unpredictable, and transform that into the numbers needed to match the Premium Bonds issued to the public.

I animated each one, so you can see how it works.

### ERNIE 1 (1957): neon tubes

A neon tube is a glass tube of gas. Put a voltage across it and it glows, but not steadily: the gas flickers at random. ERNIE 1 used that flicker.

The tubes came in pairs, and every flicker moved a counter on by one. After two seconds the counting stopped, and each character of the bond number was how far one counter of the pair was ahead of the other. A number, two letters and six digits, which were then sent by teleprinter to the Premium Bonds office in Lytham St Annes (it moved up the coast to Blackpool later) at a rate of **2,000 numbers per hour**. Now, I was going to compare a teleprinter to a fax machine, but that's still a hard one if you were born after the year 2000. Probably easier just to say we used a series of flags, with men on top of hills. Remember my baby bonds with two fewer digits? This is why. The first bonds were eight or nine characters long. Today's are eleven, and there's room for about 160 billion more, and at today's pace NS&I will have to go to twelve characters around 2033.

[![ERNIE 1: pairs of neon tubes drive pairs of counters, and the difference between them becomes each character of the bond number. Click to open it full size](/images/ernie/08-ernie1-neon-v2.gif)](/images/ernie/08-ernie1-neon-v2.gif)
*How ERNIE 1 worked (click it to see it full size). Two random counts, and the difference between them is one character. 2,000 numbers an hour sounds slow until you remember it was 1957 and the alternative was a man with a hat full of raffle tickets.*

Want to play with it? [Here's an interactive version](/images/ernie/how-ernie1-worked.html), step by step.

---

### ERNIE 2 (February 1973 to August 1988): same idea, newer electronics

<!-- PHOTO: ERNIE 2, the Goldfinger-style cabinets with the purple desk top. Credit: Photo: NS&I archive -->

ERNIE 2 kept the same idea, electrical noise turned into counts, with newer electronics. It was about 30 times faster, **65,000 numbers an hour**, and somebody clearly had fun with the cabinet, because it was designed to look like a set from *Goldfinger*. I like to think there was a red button marked "do not press".

![A small gold square on the tip of a finger](/images/ernie/31-goldfinger.jpg)
*Goldfinger.*

[![ERNIE 2: electronic noise crosses a trigger level, and each crossing is a pulse that gets counted](/images/ernie/09-ernie2.gif)](/images/ernie/09-ernie2.gif)
*How ERNIE 2 worked. Every time the noise jumps over the yellow line, that's one count. NS&I never published the circuits for ERNIE 2 and 3, so these two show the idea and the speed, not the wiring.*

---

### ERNIE 3 (1988): the size of a PC

<!-- PHOTO: ERNIE 3. Credit: Photo: NS&I archive -->

Still electrical noise, but now about the size of a desktop PC. **330,000 numbers an hour**, and a whole month's draw done in under six hours.

[![ERNIE 3](/images/ernie/10-ernie3.gif)](/images/ernie/10-ernie3.gif)
*How ERNIE 3 worked. Same idea again, just five times faster than ERNIE 2, and it no longer needed its own room.*

---

### ERNIE 4 (2004): warm electrons

<!-- PHOTO: ERNIE 4, NS&I called it futuristic-looking. Credit: Photo: NS&I archive -->

Electrons when heated start to move, they jiggle is the best term for it. In a transistor, that creates a tiny voltage that goes up and down at random. ERNIE 4 measured it: above the line is a 1, below is a 0.

Four of those 1s and 0s make a number from 0 to 15. A digit only goes up to 9, so ERNIE throws away anything from 10 to 15 and tries again. If it didn't, and squeezed 16 values into 10 digits, some digits would come up more often than others. You'll see that "too big: skip" in the animation, and the same idea comes back later when I test the Premium Bond draw.

**A million numbers an hour**, on one circuit board. ERNIE 4 is now retired to The National Museum of Computing at Bletchley Park, which is a nice touch: it went back to where its Grandad worked. Lucky it wasn't ERNIE 3, it would have had to go back down the coal mines or "Down Pit"; given the Prime Minister had closed most of them by then this is a wasted example of good political satire.

[![ERNIE 4: warm electrons make a noise voltage, which becomes bits, which become digits of a bond number](/images/ernie/11-ernie4.gif)](/images/ernie/11-ernie4.gif)
*How ERNIE 4 worked. The heat in a transistor provides the randomness this time. How it really turned the noise into digits was never published, so that step is my best guess.*

---

### ERNIE 5 (2019): light

![A small silver square on the tip of a finger, about the size of ERNIE 5's chip](/images/ernie/30-ernie5-chip-size.jpg)
*About the size of ERNIE 5's chip, on the tip of my finger.*

ERNIE 5 is a chip from a Swiss company, ID Quantique, only the size of a pea. Inside it, an LED fires single particles of light, photons, at a mirror that lets half the light through and reflects the other half back.

For one photon on its own, nothing decides which way it goes. Not a hidden cog, not something we haven't measured yet. Physics says it isn't decided until it happens. Reflected back is a 0, passed through is a 1. If that sounds familiar, it's the same family as Feynman's famous double-slit experiment: fire single photons one at a time, and nobody can say where each one will land, only the odds. Feynman said the double slit holds the only real mystery of quantum mechanics. ERNIE 5 is that mystery, turned into Premium Bond numbers.

This is the system I first set out to copy. I started by researching the 50/50 mirror, and nearly all of it was doable at home: a light, a mirror and a few lenses. Everything except the particle collector at the other end, the detector that can catch one photon at a time, and that is very expensive. The solution I did choose was far cheaper, and it glows green. That one's in [Part 2](/posts/ten-glowing-marbles-picked-a-millionaire/).

[![ERNIE 5: single photons from an LED hit a half-silvered mirror; reflected is 0, passed through is 1](/images/ernie/07-ernie5-quantum.gif)](/images/ernie/07-ernie5-quantum.gif)
*How ERNIE 5 works. One photon at a time, through the mirror or reflected off it, and not even physics knows which until it happens. How the chip turns those into digits isn't published, so that part is my best guess.*

[Play with the interactive version](/images/ernie/how-ernie5-works.html), and watch the photons pick a number.

### The race

Then I gave all five the same job: one 2019-sized draw of 8.5 million numbers.

[![The race: all five ERNIEs drawing the same 8.5 million numbers](/images/ernie/12-ernie-race.gif)](/images/ernie/12-ernie-race.gif)
*ERNIE 5 finishes before ERNIE 1 has printed 400 numbers. ERNIE 1 would need about six months, working day and night.*

---

## What people thought ERNIE was

To the people who built it, ERNIE was cabinets of electronics the size of a van. To everyone else, ERNIE was a person.

The early adverts gave him a personality, and it stuck. People have sent ERNIE Valentine's cards, Christmas cards and letters ever since. One Valentine's card read: "I sold my stocks and cashed my bonds and purchased you this card. Happy Valentine's Day!" Another saver wrote to thank him because it was a leap year and she was still a spinster.

He had famous friends, too. Bruce Forsyth came to his sixth birthday party in 1963. Judi Dench signed a photo "To that dear old gentleman 'ERNIE'". The archive even has a picture of his robot sidekick, Eric. Eric and Ernie, surely named after Morecambe and Wise, the double act everyone watched on TV, and not the Sesame Street puppets. In 1980, Madness put a song about him, "E.R.N.I.E.", on their album *Absolutely*.

ERNIE even had a face, sort of. The real ERNIE 1 was too big and too secret to show off, so the Post Office built a demonstration machine for the Postmaster General, Charles Hill, to show the press: a wooden box with two big dials, numbered 0 to 9, side by side like a pair of eyes. A replica now lives at The National Museum of Computing at Bletchley Park, where one NS&I member of staff called it "the respectable face of ERNIE".

Not everyone was a fan. Harold Wilson stood up in the House of Commons and called the whole thing a "squalid raffle".

<!-- IMAGE: an early ERNIE advert or publicity photo, e.g. Bruce Forsyth at ERNIE's 6th birthday (1963) or the 1957 Norman Wisdom poster. Credit: Photo: NS&I archive -->

---

## A little bit of history

ERNIE didn't come from nowhere. It came from the same Post Office engineers who had spent the war building codebreaking machines they weren't allowed to talk about.

[![From Bletchley Park to ERNIE 5: the timeline](/images/ernie/14-bletchley-timeline.gif)](/images/ernie/14-bletchley-timeline.gif)
*From Bletchley Park to ERNIE 5: thirty dates, from Bletchley Park being bought in 1938 to Tommy Flowers' blue plaque in 2023. I liked the first version of this so much I built a whole app for making timelines, Timeline Studio, and this is it. Every picture is free to use, with its credit underneath.*

The bit that still gets me is the secrecy. Colossus was breaking German messages in February 1944. Two years later, America unveiled ENIAC and called it the first electronic computer, and Flowers couldn't say a word. Photographs of Colossus weren't released until 1975. To be fair to ENIAC, it could be set up for any job, and Colossus was built for one: breaking the Lorenz cipher. But Colossus was electronic, it could be programmed with switches and plugs, and it got there first.

He's remembered now. There's **Flowers Close** at the old research station at Dollis Hill, a **Tommy Flowers Drive** near BT's labs in Suffolk, a Royal Mail stamp (2015) and an English Heritage blue plaque (2023). The Bank of England never did lend him the money to build a computer after the war.

When ERNIE started, people didn't trust it. A machine choosing who gets money? There must be a trick. So every month, the Government Actuary's Department tests ERNIE's numbers before the prizes go out, and it still does. The original test program was written by Dame Stephanie Shirley.

### The prizes, ERNIE by ERNIE

[![The top prize and the prize fund rate from 1957 to today, with each ERNIE's years shaded behind](/images/ernie/13-prizes-over-time.gif)](/images/ernie/13-prizes-over-time.gif)
*The top prize and the prize fund rate, with each ERNIE's years shaded behind them.*

- **1957:** the top prize was **£1,000**, and you could hold no more than £500 of bonds.
- **1968:** a weekly **£25,000** prize was added.
- **1971 to 1976:** £50,000, then £75,000, then **£100,000**.
- **By 1988:** a **£250,000** top prize when ERNIE 3 arrived.
- **April 1994:** the first **£1 million** jackpot.
- **Today:** two £1 million jackpots every month, and you can hold up to £50,000.

---

## The plan

So here's what I set out to do. ERNIE gets its numbers from nature. `RAND()` gets its numbers from a formula. I wanted to put the two side by side, inside the database, and see if I could tell them apart.

For nature, I couldn't borrow ERNIE 5's chip, so I used the next best thing: real quantum random numbers from a laboratory at the Australian National University in Canberra. It's the same idea as ERNIE 5, light that nobody can predict, just on the other side of the world. For the formula, I used SQL Server's own `RAND()`, and two more for good measure.

| Who | Where the numbers come from | Playing the part of |
|---|---|---|
| **Canberra** (ANU-QRNG) | A laser measuring quantum noise | ERNIE 5 |
| `RAND()` | A formula inside SQL Server | The local random |
| `NEWID()` | The trick most people use in T-SQL | The local random, done better |
| RANDU | A formula from IBM in the 1960s | The warning from history |

Then I did the actuary's job. Every month the Government Actuary's Department tests ERNIE's numbers before anyone gets paid, so every set of numbers here gets the same tests. I did them all with shapes, not a statistics library. Two numbers make a dot on a square. If the numbers are random, the dots spread out evenly. If they're not, you can see it.

And at the end, the winner of the tests picks a Premium Bonds millionaire.
---

## Where my quantum numbers came from

First, the ERNIE side of the test. This is the "all the way round the world" bit.

The **Australian National University** in Canberra runs a quantum random number generator and shares its numbers over the internet, for free. Even completely empty space is never perfectly still. At a tiny scale it fizzes, and that fizz is quantum, so nobody can predict it. The ANU's lab shines a laser, measures that fizz with light detectors, and turns it into numbers.

That's the same kind of thing ERNIE 5 does with its photons and its mirror. (A confession: when I started, I thought ERNIE 5 got its numbers from Canberra. I even said so to the ANU. It doesn't. But the physics is the same, and now my ERNIE does.)

This is **not** a quantum computer. There's no quantum computer anywhere in this article. A quantum computer calculates. This just measures.

### What I actually ran

So there I was on 30 November, up before 6 am, asking a laser on the other side of the world to feed my SQL Server. Twelve times. Each answer came back with 1,024 numbers, which is **12,288 quantum numbers**, and I saved every one exactly as it arrived, in case anyone (me) didn't believe it later.

I emptied both databases, switched them to quantum only, and shared the numbers out so the two never got the same one. SQL Server had files 1 to 4, PostgreSQL had 5 to 10, and files 11 and 12 picked the prizes.

You can follow a single number all the way from Canberra to my office. The first two numbers in the first file were 14054 and 1744. Each one is somewhere between 0 and 65,535, and my square is 1,000 wide, so I add a half, multiply by 1,000 and divide by 65,536. That gives the spot (214.45, 26.62), and that's exactly where SQL Server's first dot landed.

[![Two quantum numbers from Canberra, 14054 and 1744, turned into the point (214.45, 26.62) on a 1,000 by 1,000 square](/images/ernie/32-canberra-to-dot.png)](/images/ernie/32-canberra-to-dot.png)
*How one pair of numbers from Canberra becomes one dot.*

### Before that, the fallback

My first runs weren't quantum at all, but just a call to the operating system's own random number generator. It's a very good one, made for encryption, but it's not a laser in Australia. Every number was labelled, though, so the tables below show both: **(ANU-QRNG)** for the real quantum numbers, and **(fallback)** for the operating system's.

### Quantum only, or nothing

So it can never quietly fall back, I added a switch:

```sql
UPDATE ernie.Config SET RequireQuantum = 1;
```

With the switch on, ERNIE only accepts numbers from Canberra. If it can't get them, it stops and leaves the last run exactly as it was. And one call tells you where every number came from:

```sql
EXEC ernie.usp_Provenance;
```

After the real run, it said: quantum only, every number in the pool from Canberra, 2,000 quantum dots in each database, and 14 prizes, every one decided by the vacuum in Canberra.

[![Where ERNIE's random numbers come from: three possible sources and the switch that decides which it will accept](/images/ernie/15-where-the-randomness-comes-from.gif)](/images/ernie/15-where-the-randomness-comes-from.gif)
*Three ways the database can get a number, and the switch that decides which ones it will accept.*

### What the tests can't tell you

The ANU doesn't send out the raw measurements. It runs them through a published clean-up step first, to iron out tiny imbalances in the hardware. My first reaction was suspicion. Isn't a hidden step exactly where a codebreaker finds a way in?

Not here. The recipe is public and fixed, and knowing a recipe doesn't tell you what went into it. Enigma was broken through habits in how the operators used it, not because of a clean-up step.

But it did teach me something about my own tests. Every test in this article can prove numbers are **bad**. None of them can prove numbers are **quantum**. A good enough formula would pass every one. So, in the end, part of it is trust, and I'm very happy to put mine in Canberra. The ANU's Department of Quantum Science is a highly respected research group, its generator has been running publicly for well over a decade, and the way it works is published in peer-reviewed physics journals.

---

## SQL Server 2025, in 2D

Now the tests. First in SQL Server, with every dot flat on a square. Then in PostgreSQL, where every dot gets a height as well.

### Episode 1: asking Canberra

This is where SQL Server 2025 gets to show off. It can call a website from inside the database, all by itself, with `sp_invoke_external_rest_endpoint`. Store the key once, and the quantum numbers arrive straight into a table:

```sql
EXEC @rc = sp_invoke_external_rest_endpoint
     @url        = N'https://api.quantumnumbers.anu.edu.au?length=1024&type=uint16',
     @method     = 'GET',
     @credential = [https://api.quantumnumbers.anu.edu.au],
     @response   = @response OUTPUT;

INSERT ernie.EntropyPool (Source, Val)
SELECT 'ANU-QRNG', CAST(value AS int)
FROM OPENJSON(@response, '$.result.data');
```

That's 1,024 numbers per call. Each number is between 0 and 65,535, and each one is used once and then marked as used. ERNIE never reuses a number.

### Episode 2: the detector plate

Two numbers make one dot on a 1,000 × 1,000 square. The 1,000 × 1,000 square is effectively the detector plate in the experiments mentioned above: the screen behind Feynman's double slit, or the detectors behind ERNIE 5's 50/50 mirror. Each dot is like a photon arriving.

To have something to compare Canberra with, I fired dots from the local random as well:

- **`NEWID`**: the usual trick people use in T-SQL to get a random number.
- **`RAND(seed)`**: what people write when they want "a different random number on every row", by giving `RAND` a different starting number (the seed) each time.

[![Left: 2,000 dots from ERNIE spread evenly across the plate. Right: 2,000 dots from RAND(seed), all on one short line](/images/ernie/01-detector-plate-v2.png)](/images/ernie/01-detector-plate-v2.png)
*Left: 2,000 dots from ERNIE. Right: 2,000 dots from `RAND(seed)`. You may need to squint. They're all on that one little line.*

`RAND(1)` is 0.71359, `RAND(2)` is 0.71361, `RAND(3)` is 0.71363. Seeds next to each other give answers next to each other, so all 2,000 dots landed on one short, thin line. No test needed. But we'll do them anyway, because that's what the actuary is for.

### Episode 3: the actuary

Three tests, and everyone takes all three: Canberra, `NEWID` and `RAND(seed)`.

**Test 1: work out pi.** Draw a circle that touches all four sides of the plate. If the dots are spread evenly, the share of them inside the circle gives you pi.

[![Test 1: Canberra's 2,000 dots spread across the square, 1,565 inside the circle, giving 3.130. RAND(seed)'s 2,000 dots all sit on one short line inside the circle, giving 4.000](/images/ernie/33-pi-test-v2.png)](/images/ernie/33-pi-test-v2.png)
*Four times the share inside the circle should land near pi. Canberra gets close. `RAND(seed)` gets 4.*

SQL Server's circle isn't actually a circle. It's a shape with lots of straight sides, and its area gives pi as **3.14033**. So that's what the dots should be aiming at.

| Where the numbers came from | Estimate of pi |
|---|---|
| Quantum (ANU-QRNG) | 3.130 |
| Quantum run (fallback) | 3.108 |
| NEWID | 3.158 |
| RAND(seed) | **4.000** |

`RAND(seed)` thinks pi is 4. Every one of its dots landed inside the circle, which, to be fair, is where they all were.

**Test 2: count the squares.** Cut the plate into 100 squares and count the dots in each. This is called a chi-square test, and it gives one score. Too high, and the dots are lumpy. Too low, and they're suspiciously tidy. Real randomness is a little bit uneven, and that matters later.

[![Test 2: three 10 by 10 grids of dot counts. Canberra is a little uneven and passes. RAND(seed) has all 2,000 dots in one square and fails. A too-tidy grid with every square between 16 and 23 fails for being too even](/images/ernie/34-count-the-squares.png)](/images/ernie/34-count-the-squares.png)
*About 20 dots a square is fair. Canberra wobbles a bit, which is right. `RAND(seed)` puts all 2,000 in one square. Too tidy fails too.*

| Where the numbers came from | Score | Emptiest square | Busiest square | Verdict |
|---|---|---|---|---|
| Quantum (ANU-QRNG) | 110.4 | 9 | 35 | pass |
| Quantum run (fallback) | 83.7 | 10 | 30 | pass |
| NEWID | 86.4 | 10 | 28 | pass |
| RAND(seed) | 198,000 | 0 | **2,000** | FAIL: lumpy |

A pass is anywhere between 73 and 128.

**Test 3: nearest neighbours.** For every dot, measure the distance to the nearest other dot, and take the average. Random dots have a known average distance. If the dots are closer than that, they're clumped. If they're further apart, they've been spread out on purpose.

[![Test 3: a close-up of the plate with a line from each dot to its nearest neighbour. Canberra's gaps vary and average 11.31, a pass. RAND(seed) has no dots in view because all 2,000 are on one short line, average 0.05. A too-spread-out example has every gap about the same](/images/ernie/35-nearest-neighbours-v2.png)](/images/ernie/35-nearest-neighbours-v2.png)
*Random dots have some short gaps and some long ones, averaging about 11.28. Canberra gets 11.31. `RAND(seed)` gets 0.05.*

| Where the numbers came from | Average distance | Expected | Verdict |
|---|---|---|---|
| Quantum (ANU-QRNG) | 11.31 | 11.28 | pass |
| Quantum run (fallback) | 11.23 | 11.28 | pass |
| NEWID | 11.35 | 11.28 | pass |
| RAND(seed) | 0.05 | 11.28 | FAIL: clumped |

The score so far: Canberra passes all three. `RAND(seed)` fails all three. `NEWID` passes too, which is why people use it. So far, so flat. Hold that thought, because flat is exactly where RANDU hides.

### Episode 4: the draw

Now for a draw. Every bond gets a square on a board. A random dot lands on one square, and that bond wins.

The only hard part is making it fair. I have 5,000 bonds, so the obvious board is 71 squares by 71. But my numbers go from 0 to 65,535, and 65,536 doesn't divide by 71. Some columns would get 924 possible landing spots and others 923, so some bonds would have a slightly better chance than others.

So the board is **128 × 64** squares. 65,536 divides exactly by both, so every square is exactly the same size. That leaves 3,192 squares with no bond on them, and I call them **the void**. A dot that lands in the void doesn't count, and we go again. It's the same "too big: skip" as ERNIE 4.

[![The board: 5,000 bonds, one square each, seven prizes, and a hatched void](/images/ernie/04-the-board-v2.png)](/images/ernie/04-the-board-v2.png)
*5,000 bonds, one square each. Seven prizes. Dots that land in the hatched void don't count.*

Here's the December draw, quantum only, every number from Canberra:

```
PrizeRank  Prize       BondNumber  Holder   Attempts  Source
1          £1,000,000  1984665734  Denzil   2         ANU-QRNG
2          £100,000    1983953024  Boycie   1         ANU-QRNG
3          £50,000     1983438289  Trigger  1         ANU-QRNG
4          £25,000     1971496437  Mike     2         ANU-QRNG
...
```

Denzil gets the million: his first dot landed in the void, the second on his square. Boycie will be unbearable. Mike wins twice, which is more than the Nag's Head has ever paid out.

And no Premium Bonds post is complete without the number in lights, so the database draws the winning number as the digits on a calculator display:

![The jackpot bond number drawn as seven-segment digits in SQL Server's spatial results](/images/ernie/05-jackpot-display.png)
*The jackpot in lights. This one is from an earlier run on the fallback numbers, so it shows that run's winning bond.*

---

## PostgreSQL and PostGIS, in 3D

This is where it gets interesting. Same numbers from Canberra, same tests, but now every dot has a height, so the square becomes a cube. PostgreSQL can't call a website by itself, so I fetched the numbers outside and loaded them in. **SQL Server wins round one**, fair and square. After that, PostGIS takes over.

The detector plate becomes a **detector cube**: three numbers per dot, so every dot has a height as well. The square grid, the nearest-neighbour search and the circle are all one function each in PostGIS. Its circle has fewer sides, so its pi is **3.12145**. Each database has its own pi.

### Suspect 1: PostGIS's own random points

PostGIS has a function, `ST_GeneratePoints`, that makes random points in any shape. Let's test it.

[![Suspect 1: quantum dots from Canberra pass both tests, PostGIS's ST_GeneratePoints is too even and too spread out](/images/ernie/36-suspect1-st-generatepoints.png)](/images/ernie/36-suspect1-st-generatepoints.png)
*Canberra's dots clump and leave gaps. ST_GeneratePoints spaces its dots out, so every square gets nearly the same number.*

| Where the numbers came from | Count the squares | Nearest neighbours |
|---|---|---|
| Quantum (ANU-QRNG) | pass | pass |
| Quantum run (fallback) | pass | pass |
| ST_GeneratePoints | **FAIL: too even** | **FAIL: too spread out** |

It failed, but not because it's lumpy. It's **too good**. Every square got between 16 and 23 dots. Real randomness gives you anything from 10 to 31. `ST_GeneratePoints` spreads its points out on purpose, which is great for drawing a map and useless for picking a millionaire.

### Suspect 2: RANDU

RANDU was IBM's random number generator in the 1960s, and it's one line: multiply the last number by 65,539 and keep the remainder.

```sql
SELECT n + 1, (65539 * x) % 2147483648 FROM r WHERE n < p_count * 3
```

[![RANDU: take the last number, multiply by 65,539, keep the remainder after dividing by 2,147,483,648. The real first numbers from a seed of 1957, three to a dot](/images/ernie/37-randu-one-line-v2.png)](/images/ernie/37-randu-one-line-v2.png)
*RANDU's real first numbers from a seed of 1957. Three in a row make one dot.*

I started it on 1957, the year of ERNIE's first draw, and ran the tests. RANDU passed them all. Looking at any face of the cube, it looks just as random as ERNIE.

Now turn the cube.

### Turn the cube

In 1968, George Marsaglia published a paper called *Random Numbers Fall Mainly in the Planes*. He showed that every three RANDU numbers in a row are tied together by a simple sum: **9x − 6y + z always comes out as a whole number**. So every RANDU dot sits on one of a few flat sheets inside the cube.

You only see them from one exact angle. In PostGIS, turning the cube to that angle is one function, `ST_Affine`, and then another function counts how many piles the dots fall into.

[![Left: RANDU from the front looks random. Middle: RANDU turned to the right angle shows 15 sheets. Right: the quantum run from the same angle is still a cloud](/images/ernie/02-randu-planes-v2.png)](/images/ernie/02-randu-planes-v2.png)
*Left: RANDU from the front. Middle: RANDU turned to the right angle. Right: ERNIE's dots from the same angle.*

| Where the numbers came from | Dots | Sheets | Verdict |
|---|---|---|---|
| Quantum (ANU-QRNG) | 2,000 | 0 | pass |
| Quantum run (fallback) | 2,000 | 0 | pass |
| RANDU | 2,000 | **15** | FAIL: every dot on a sheet |

Every single RANDU dot is on one of 15 sheets. ERNIE's dots, from the same angle, are still just a cloud. No wonder Donald Knuth, who wrote the book on this (literally, *The Art of Computer Programming*), called RANDU "truly horrible".

SQL Server can't draw this or turn the cube, because it ignores the third number. It can still catch RANDU, though, with no shapes at all. More on that in a minute.

### The draw you must never do

PostGIS runs the same fair board as SQL Server. But I wanted to show why the board has to be squares.

Here's an idea that sounds fair: put each bond holder at a random spot, drop a random dot, and the nearest holder wins.

PostGIS can draw, around each holder, the patch of the plate that's closer to them than to anyone else. It's called a Voronoi diagram, and your chance of winning is the size of your patch.

![200 holders and the patch of the plate each one would win](/images/ernie/03-unfair-voronoi.png)
*200 holders. Fair odds would be 0.5% each. The luckiest holder gets 0.87%, the unluckiest 0.17%.*

The luckiest holder is **five times** more likely to win than the unluckiest. SQL Server can't draw a Voronoi diagram. The best it could do is run thousands of draws and count.

### Fair's fair: PostGIS wasn't perfect either

- It can't fetch the numbers from Canberra by itself. SQL Server 2025 doing that in one call is lovely.
- `ST_GeneratePoints` says it makes random points, and you only find out it's too tidy if you test it.
- Its pi is further out than SQL Server's, unless you ask for a rounder circle.

---

## No shapes at all: a table with 1,000 columns

After all that, I had a thought. What if the detector isn't a shape at all? What if it's a **table with a column for every unit across**?

So `Raster` has a row for every unit up, and a column for every unit across: `c0` to `c999`. That's 1,002 columns, and SQL Server's limit is 1,024. Nobody types 1,000 column names, so the database writes the `CREATE TABLE` for me:

```sql
DECLARE @cols nvarchar(max) =
    (SELECT STRING_AGG(CAST(CONCAT(N'c', value, N' smallint SPARSE NULL') AS nvarchar(max)), N', ')
            WITHIN GROUP (ORDER BY value)
     FROM GENERATE_SERIES(0, 999));
```

`SPARSE` means an empty cell takes no space. 20,000 dots went in in about a second, and the whole table is 336 KB.

[![The 1,000-column table drawn as a picture: ERNIE is static, RAND(seed) is a line, RANDU looks fine from above](/images/ernie/06-raster-heatmap-v2.png)](/images/ernie/06-raster-heatmap-v2.png)
*The table, drawn as a picture. ERNIE's run is static. `RAND(seed)` is one diagonal line. RANDU looks perfectly fine from above. Right: the sum test, where every RANDU dot lands right on zero.*

### GROUP BY CUBE, for a cube

SQL has had `GROUP BY CUBE` for years, and here it finally gets to look at an actual cube. One query counts the dots in the 1,000 little cubes, on each of the three faces, and along each edge. It's looking at the cube from every side at once.

[![GROUP BY CUBE: the 1,000 little cubes, the three faces and the three edges, with ERNIE and RANDU's results for each](/images/ernie/38-group-by-cube.png)](/images/ernie/38-group-by-cube.png)

| Looking at | ERNIE (fallback) | RANDU |
|---|---|---|
| The 1,000 little cubes | pass | **FAIL** |
| Each of the three faces | pass | pass |
| Each edge | pass | pass |

Every face passes. Only the little cubes notice something's wrong, and only just. RANDU's sheets are on a slant, so no flat view lines up with them.

### Catching RANDU with a sum

You don't need to turn the cube if you already know the sum. For every three RANDU numbers, `9x − 6y + z` lands on a multiple of 1,000. Random dots only do that 1.7% of the time.

[![Catching RANDU with a sum: two RANDU dots worked through land on a multiple of 1,000, a random dot doesn't, and 100% of RANDU dots are on a sheet against 1.7% for random](/images/ernie/39-sum-test.png)](/images/ernie/39-sum-test.png)

| Where the numbers came from | On a sheet | Expected if random | Verdict |
|---|---|---|---|
| ERNIE (fallback) | 1.85% | 1.7% | pass |
| RAND(seed) | 1.79% | 1.7% | pass |
| RANDU | **100%** | 1.7% | FAIL |

So SQL Server *can* catch RANDU, with arithmetic and no shapes. It just can't show you.

I also tried columnstore. It's brilliant at reading a few columns from a huge table, and that's exactly what this isn't: on the 1,000-column table it was slower. On the plain table, one row per dot, it shrank 11 million dots from 496 MB to 66 MB, and the `CUBE` query went from 616 ms to 66 ms.

---

## The race

Same 2,000 dots, same nearest-neighbour test.

[![The race: SQL Server with a spatial index 46.7 s, SQL Server the stupid way 1.9 s, PostGIS 0.04 s](/images/ernie/40-the-race.png)](/images/ernie/40-the-race.png)

| | Time |
|---|---|
| SQL Server, the proper way with a spatial index | 46.7 s |
| SQL Server, the stupid way | 1.9 s |
| PostGIS, with its index | **0.04 s** |

PostGIS is about a thousand times faster than SQL Server done properly, and fifty times faster than SQL Server done badly.

---

## So, could I tell them apart?

Yes, but only by looking from the right angle.

| Who | Flat tests | Turn the cube | Verdict |
|---|---|---|---|
| **Canberra** (ERNIE 5's stand-in) | pass | still a cloud | random, as far as any test can tell |
| `RAND(seed)` | **FAIL** | | not random at all |
| `NEWID` | pass | | fine for the flat tests |
| RANDU | pass | **15 sheets** | looks random, isn't |
| `ST_GeneratePoints` | **FAIL: too tidy** | | spread out on purpose |

The formula that fooled every flat test only gave itself away when I turned the cube. And remember what the tests can't tell you: Canberra passing proves nothing is wrong with its numbers, not that they're quantum. That part is trust, the same trust NS&I puts in ERNIE 5 every month.

---

## Credit where it's due

PostgreSQL and PostGIS did the hard parts in one line each: the grid, the Voronoi diagram, turning the cube, counting the piles, and finding nearest neighbours. And SQL Server 2025 did something PostgreSQL can't do out of the box: it phoned Australia and asked the vacuum for a number.

A big thank you to the **ANU Quantum Numbers** team at the Australian National University, whose free service supplied every quantum number in this article: https://quantumnumbers.anu.edu.au

**And then I went further.** Quantum light from Canberra is all very well, but I wanted to *hear* the randomness. So I bought ten uranium glass marbles off eBay, built my own Geiger counter, and let radioactive decay pick a Premium Bonds millionaire. That's in [Ten Glowing Marbles Picked a Millionaire (in SQL)](/posts/ten-glowing-marbles-picked-a-millionaire/), along with Richard Feynman, the Manhattan Project and an alarming number of bananas.

The code will be up on GitHub in a few days: the SQL for both databases, the animations and every quantum number I used.

> https://github.com/sqlartist/ernie-sql

Denzil's got the million, Boycie's unbearable, and every number came from Canberra. Lovely jubbly.

---

## Sources for the history

- NS&I, *All about ERNIE*: https://www.nsandi.com/about-us/ernie
- NS&I corporate, *The story of ERNIE*: https://nsandi-corporate.com/media-resources/ernie
- NS&I press release, archive images for the 65th anniversary of the first draw (30 May 2022): https://www.nsandi.com/about-us/press-releases/2022/nsi-releases-archive-imagery-celebrate-65th-anniversary-first-premium-bonds-draw
- Which?, *Premium Bonds turn 70*: https://www.which.co.uk/news/article/premium-bonds-turn-70-how-they-stole-the-hearts-of-uk-savers-a2Pyy2z6ErPb
- NS&I historical interest rates (PDF): https://www.nsandi.com/files/published_files/asset/pdf/historical-interest-rates.pdf
- The Register, 1 March 2019: https://www.theregister.com/offbeat/2019/03/01/uks-beloved-rngesus-machine-ernie-goes-quantum-in-5th-iteration/665449
- Patrick Collinson, *Premium bond Ernie takes quantum leap into fifth generation*, The Guardian (reprinted on inkl): https://www.inkl.com/news/premium-bond-ernie-takes-quantum-leap-into-fifth-generation
- Science Museum Group, *GPO ERNIE I* (object 1990-298): https://collection.sciencemuseumgroup.org.uk/objects/co62675
- Lightstraw, *ERNIE in Detail* (the demonstration machine): https://www.lightstraw.uk/gpo/posb/ernie/detail1.html
- optics.org, March 2019: https://optics.org/news/quantum-optics-chip-picks-uk-premium-bond-winners
- Lightstraw GPO pages: https://lightstraw.uk/gpo/posb/ernie/tech1.html
- English Heritage, Tommy Flowers blue plaque: https://www.english-heritage.org.uk/visit/blue-plaques/tommy-flowers/
- The National Museum of Computing, *Rebuilding Colossus*: https://www.tnmoc.org/rebuilding-colossus
- T. H. Flowers, "The Design of Colossus", *Annals of the History of Computing* 5(3), July 1983
- Richard Feynman, *The Feynman Lectures on Physics*, Volume III, Chapter 1, "Quantum Behavior": https://www.feynmanlectures.caltech.edu/III_01.html
- George Marsaglia, "Random Numbers Fall Mainly in the Planes", *PNAS*, 1968
- Donald Knuth, *The Art of Computer Programming*, Vol. 2, *Seminumerical Algorithms* (RANDU, "truly horrible"); see also John D. Cook, "A truly horrible random number generator": https://www.johndcook.com/blog/2019/04/14/randu/
