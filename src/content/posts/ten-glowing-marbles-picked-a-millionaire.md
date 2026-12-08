---
title: "Ten Glowing Marbles Picked a Millionaire (in SQL)"
mediumUrl: "https://medium.com/beyond-localhost/ten-glowing-marbles-picked-a-millionaire-in-sql-991f7fdc0aca"
subtitle: "eBay uranium glass, a home-made Geiger counter, Richard Feynman, and a Premium Bonds draw decided by radioactive decay in SQL Server."
date: 2026-12-07T22:05:00.000Z
cover: "/images/ernie/27-marbles-under-uv.jpg"
tags: ["Quantum", "Physics", "SQL", "Randomness", "History"]
era: "Today"
draft: false
---
> **This is the second part.** The first is [Rebuilding Britain’s Quantum Lottery Machine in SQL](/posts/ernie-codebreakers-quantum-light-premium-bonds-in-sql/).

## He who dares

Last night ten glowing green marbles in my office picked a Premium Bonds millionaire. A Geiger counter I soldered together myself listened to the uranium in them falling apart, one atom at a time, and SQL Server turned the clicks into a prize draw. Marlene won. Boycie is going to be insufferable.

Del Boy would have taken one look at them and called them bubbles, and he wouldn't have been far wrong.

It's not even the first time the Trotters have had something glowing on their hands. In *The Yellow Peril* (series 2, 1982), Del gets the job of decorating Mr Chin's Chinese restaurant kitchen, with paint supplied by Trigger, and uses the leftovers to smarten up Mum's gravestone for the anniversary. Only afterwards do they find out the paint is luminous. The kitchen glows, and Mum's headstone lights up the cemetery at night, bright enough, as Grandad has it, to be on the flight path into Heathrow.

[![Mum's headstone glowing in the dark cemetery, from Only Fools and Horses, The Yellow Peril](/images/ernie/41-yellow-peril.png)](/images/ernie/41-yellow-peril.png)
*Only Fools and Horses, "The Yellow Peril" (BBC One, 18 November 1982). Written by John Sullivan. © BBC.*

Only Fools and Horses had one real rival for viewers: ITV's *Minder*. And you won't believe this, but ERNIE was in that too. Sort of. In a short film made for National Savings staff, never shown on TV, Dave the barman is convinced his wife is seeing a bloke called Ernie from Blackpool. Terry takes him up there to sort it out, and Rula Lenska breaks the news that Ernie is a computer. The credits list ERNIE as "Himself". Glynn Edwards, who played Dave, was paid partly in Premium Bonds, and never won a thing. Not even Dave. You'd be hard pressed to find anyone in the real world who's ever won a prize.

Forty years later, here I am with a bag of glowing marbles.

---

## Previously, on ERNIE

ERNIE is the machine that picks the Premium Bonds winners. In [Rebuilding Britain’s Quantum Lottery Machine in SQL](/posts/ernie-codebreakers-quantum-light-premium-bonds-in-sql/) I built it in SQL Server and PostgreSQL and fed it quantum random numbers from a lab in Canberra. It all worked, but the randomness was coming down a wire from the other side of the world, and I wanted to *hear* it. I should have stopped there and had a nice cup of tea and a lie down. I didn't.

This is **ERNIE 6**, the home-office edition. By the end of it, a home-made Geiger counter had listened to uranium falling apart, and SQL Server had turned the clicks into a Premium Bonds draw.

Onto the article.

---

## How do you buy uranium without being weird about it?

That was my actual first question. It turns out you don't have to be weird about it at all. Uranium glass is the green art deco glass your nan might have had in a cabinet, and it glows under UV because there's a little uranium in it. Collectors buy it all the time, and eBay openly has a section called *Uranium Glass*. That relaxes you a little.

So I ordered ten marbles. They turned up by Royal Mail Tracked 48, no signature required, in a holographic bag inside a padded envelope.

![The parcel](/images/ernie/16-uranium-glass-parcel.jpg)
*Uranium. Tracked 48, no signature required. Paid and printed from eBay.*

![The bag](/images/ernie/17-uranium-glass-bag.jpg)
![The marbles](/images/ernie/18-uranium-glass-marbles.jpg)
*Ten marbles of uranium glass. Del would sell them as genuine Venetian.*

I have a lot of UV lamps for curing resin, so I turned one on.

![Ten uranium glass marbles glowing green under UV light](/images/ernie/28-marbles-under-uv.mp4)
*Lights off, UV on. That green is the uranium.*

![Ten marbles under UV](/images/ernie/27-marbles-under-uv.jpg)
*If you've seen The Rock, you're thinking it too. Nicolas Cage spent the whole film trying not to drop little green glass balls. His were full of VX nerve gas. Mine are just a bit uranium.*

And if I drop them, [Brian](/posts/im-53-she-is-33-and-wants-a-baby-so-meet-brian-the-sausage-dog-sql-animation-is-a-bonus/) will eat them. So for this entire time I have been moving around the office in slow motion, with Sean Connery's immortal line "Welcome to the Rock" playing in my head. There was another line about the prom queen, but I'll leave that to your imagination.

![One marble](/images/ernie/24-marble-and-feynman-diagram.jpg)
![One marble under UV](/images/ernie/25-marble-under-uv.jpg)
![Close up](/images/ernie/26-marble-under-uv-closeup.jpg)
*One marble, in daylight and under UV.*

If you look at my wrist in the first photo, you'll see my tribute to Richard Feynman's Nobel Prize-winning Feynman diagrams. During the Second World War, uranium in the US was collected up by the government for the Manhattan Project, and American uranium glass stopped being made until the late 1950s. The Manhattan Project is, coincidentally, where Feynman was working. (It's also where he was cracking everyone's safes, which I've [already put in SQL Server](/posts/cracking-feynmans-safes-in-sql-server/).)

It's quite remarkable. I set out researching and writing my articles on what seem like random topics, and almost all of them turn out to have something in common that isn't SQL. Flowers built Colossus and then ERNIE. Feynman explained why nobody can say whether a single photon will pass through a half-silvered mirror or be reflected by it, and that is exactly how ERNIE 5 picks its numbers. And the stuff that makes my marbles glow was, for a few years, the most closely guarded material on Earth.

---

## Two Geiger counters

First I bought a proper one, the FS-5000.

![FS-5000](/images/ernie/19-fs5000-detector.jpg)
![FS-5000 reading](/images/ernie/20-fs5000-reading.jpg)
*0.18 μSv/h, which is about what any room in Britain reads.*

It didn't seem to pick up much at all. Radiation comes in different kinds, and uranium glass mostly gives off the weak kinds, the ones a sheet of paper or a plastic case can stop. My best guess is that the FS-5000's case stops most of what the marbles give off.

So I built one. It's a kit, the RadiationD v1.1, with a bare M4011 Geiger tube sitting out in the open across the top of the board, where the marbles can get right up against it.

![Home-built Geiger counter](/images/ernie/21-home-built-geiger.jpg)
*The one I built. The glass tube across the top is the bit that clicks.*

That one clicked away quite happily.

---

## Is this going to kill me? A guide in bananas

I want to keep this bit light, because everyone thinks "uranium" means certain death. So let's talk about bananas.

Bananas are radioactive. They're full of potassium, and a tiny bit of all potassium is potassium-40, which decays. Radiation dose is measured in sieverts, and a microsievert (μSv) is a millionth of one. A millisievert (mSv) is a thousandth. Eating one banana gives you about 0.1 microsieverts, and it's become a bit of a thing to compare everything to how many bananas' worth of radiation it is, and whether bananas will kill you. There's even a name for it, the Banana Equivalent Dose.

| Bananas | Dose | What that's the same as |
|---|---|---|
| 1 | 0.1 μSv | Eating one banana. The universe yawns. |
| 50 | 5 μSv | A dental X-ray. Or about 6 kg of bananas, at which point your dentist is the least of your problems. |
| 30–50 an hour | 3–5 μSv | Sitting in a plane at cruising height. London to New York is about 400 bananas. Nobody offers you the banana option. |
| 70 a day | 7 μSv | Being alive in Britain. Rocks, soil, the air in your house and space itself add up to about 70 bananas a day, every day, whether you like bananas or not. |
| 280 | | **You.** An adult human contains as much potassium-40 as about 280 bananas. You are more radioactive than the fruit bowl. |
| 140–1,000 | 0.014–0.1 mSv | A chest X-ray, depending on whose chest X-ray and whose figures. Also: whole shipping containers of bananas have set off the radiation alarms at ports. |
| 4,000 | 0.4 mSv | A mammogram. |
| 20,000 | 2 mSv | A CT scan of your head. Or 55 bananas a day for a year. |
| 10 million, all at once | 1 Sv | Mild radiation sickness. You will not get there. You'd be sick from the bananas long before the radiation noticed you. |
| 100 million, all at once | 10 Sv | Fatal. Also about 12,000 tonnes of fruit, roughly the weight of the Eiffel Tower, so it's the crushing you'd want to worry about. |

The twist is that the banana barely counts. Your body keeps its potassium level steady, so your kidneys get rid of the extra within hours. It's a mostly theoretical banana. I'm telling you, though, after this people will stop eating them.

**So how many bananas are my marbles?** With the marbles right up against the tube, my counter went from about 30 clicks a minute to about 110. (Geiger counter people call that CPM, counts per minute.) For an M4011 tube that's roughly half a microsievert an hour right at the glass. About **five bananas an hour**, if you sleep with them taped to a Geiger tube. Move them across the room and they disappear into the background.

A minor diversion, because I had to stop myself laughing. There's a story that goes round, and it might be true or it might be an urban myth, about a man who tried to rob a bank with a banana. He burst in and shouted:

**"Freeze, mother-stickers, this is a f\*\*\*-up!"**

The staff fell about in hysterics and he fled in humiliation. Still the most dangerous thing anyone has done with a banana.

---

## Recording the decays

Every click is one atom falling apart, and when the next one goes is exactly the sort of thing physics says nobody can know. So I recorded it on my phone: about 13 minutes with the marbles and 2 minutes without.

**Turn your sound on for this bit. The sound is the whole point.**

You've heard it before, even if you've never seen a Geiger counter. It's the crackle in every film and TV show where something radioactive turns up, from *Chernobyl* to *Fallout*: the noise that tells the audience, before anyone says a word, that this is the dangerous bit. Each one of those clicks is a single atom falling apart, and nobody, not me, not SQL Server, not physics, can tell you when the next one will come. That crackle is the random number.

![The Geiger counter clicking with the marbles against the tube, with sound](/images/ernie/22-marbles-clicking.mp4)
*40 seconds with the marbles against the tube. Listen to how uneven it is: bursts, then gaps, then bursts.*

![The Geiger counter with no marbles, just background clicks, with sound](/images/ernie/23-no-marbles.mp4)
*And without them. Just the background: rocks, space and the odd banana.*

![The clicks](/images/ernie/marble.clicks.png)
*The first 10 seconds of the recording. Every green line is a decay.*

| Recording | Clicks | Rate |
|---|---|---|
| Background, no marbles | 60 | 30 CPM |
| With the marbles, first 2 minutes | 221 | 112 CPM |
| With the marbles, minute 5 to the end | 887 | 110 CPM |

Minutes 2 to 5 are missing on purpose. A couple of minutes in, the marbles started to roll away\*, so I carefully gathered them up. The recording caught all of it: the count jumped to over 200 a minute, full of clicks in pairs about 60 milliseconds apart. That's marbles clattering together, not uranium, so those three minutes are out.

*\* The marbles started to roll away. Don't take this as any sign other than the experiment was completely fine. It turns out the table was wonky.*

A small Python script finds *when* each click happened, and everything after that is SQL. Each click becomes a row. `LAG()` looks at the row before, so the database can work out the gap: the time between one click and the next. Then two gaps in a row make one bit. If the first gap is shorter it's a 0, if it's longer it's a 1, and if they're the same you throw them away and go again. Each gap is only used once. It doesn't matter if the counter is a bit lopsided, because with a radioactive source "short then long" is exactly as likely as "long then short". The trick has a name, too. John von Neumann described it in 1951, and it's known as a von Neumann extractor. Sixteen bits make one ERNIE number, labelled `GEIGER`.

[![ERNIE 6: clicks from the Geiger tube, the gaps taken in pairs, and every pair making a bit](/images/ernie/29-ernie6-how-it-works.gif)](/images/ernie/29-ernie6-how-it-works.gif)
*How ERNIE 6 works. Every green line is a click, the brackets are the gaps in pairs, and every 16 bits make a number. The clicks here are simulated at the same rate as my marbles. [Play with the interactive version](/images/ernie/how-ernie6-works.html).*

```sql
WITH gap AS (
    SELECT N, Sample - LAG(Sample) OVER (ORDER BY N) AS Gap
    FROM ernie.GeigerClick WHERE Recording = @rec),
pair AS (
    SELECT (N - 1) / 2 AS PairNo,
           MAX(IIF(N % 2 = 1, Gap, NULL)) AS First,
           MAX(IIF(N % 2 = 0, Gap, NULL)) AS Second
    FROM gap WHERE N >= 1 GROUP BY (N - 1) / 2)
SELECT IIF(First < Second, 0, 1) AS Bit
FROM pair WHERE Second IS NOT NULL AND First <> Second;
```

The ten clean minutes made **553 bits**, 291 ones and 262 zeros, which is well within chance, and that's **33 ERNIE numbers**. A monthly draw needs about 20.

So I held one. I switched on the same quantum-only switch as in the first part, and added one new setting, `OnlySource = 'GEIGER'`, so not a single number could come from Canberra or the operating system:

```
PrizeRank  Prize       BondNumber  Holder   Source
1          £1,000,000  1988078823  Marlene  GEIGER
2          £100,000    1983271990  Denzil   GEIGER
3          £50,000     1978322615  Marlene  GEIGER
4          £25,000     1994477375  Marlene  GEIGER
...
```

Marlene wins the million, and £75,000 on top, from ten marbles in my office. PostgreSQL, given the same clicks, would draw exactly the same bonds. Boycie will want to know how.

*A note for the deep experts: if you want ERNIE 6 to make authentic old-style bond numbers, the second letter isn't random. It's the millions digit in disguise. The first letter was the bond's value, the number in front was the tens of millions, and only ten letters ever stood in for the millions.*

```sql
-- Old-style Premium Bond: [tens of millions][value letter][millions letter][six digits]
-- e.g. 2AS 123456 = bond 27,123,456, a £1 bond
CREATE TABLE millions_letter (letter CHAR(1) PRIMARY KEY, digit INT);
INSERT INTO millions_letter VALUES
 ('Z',0),('B',1),('F',2),('K',3),('L',4),
 ('N',5),('P',6),('S',7),('T',8),('W',9);
```

Thanks to Tommy Flowers, who started all this, to Richard Feynman, who explained why nobody can predict a photon, and to whoever runs the Uranium Glass section on eBay.

I did think about drawing ERNIE 6 in SQL spatial, like the advent calendar. But this has been a long one, and you now know everything you need to break randomness and win the Premium Bonds yourselves. Good luck with that. ERNIE 6 in SQL spatial will have to wait for the next one.

So when NS&I runs out of numbers around 2033 and needs a new machine, I have a name ready. **T.R.E.V.O.R.**: Timing Radioactive Entropy Via Observed Randomness.

Ten little green bubbles in my office and a millionaire at the end of it. Pop the champagne, Rodney.

The code will be up in a few days: https://github.com/sqlartist/ernie-sql

Lovely jubbly.

---

## Sources

- Martin Gillow, *Who or what was ERNIE?* (bond number letters): https://ernie.virtualcolossus.co.uk/history
- Banana equivalent dose and everyday radiation doses: UK Health Security Agency, *Ionising radiation: dose comparisons*, and the US NRC
- Bananas setting off port radiation monitors: widely reported
- M4011 Geiger tube datasheet and CPM to μSv/h conversion
- Uranium glass and the Manhattan Project: Corning Museum of Glass, *Uranium glass*
- Only Fools and Horses, "The Yellow Peril", written by John Sullivan, BBC One, 18 November 1982: https://www.comedy.co.uk/tv/only_fools_and_horses/episodes/2/5/
- minder.org, episode guide #6.9 "Number" (the National Savings staff film): https://www.minder.org/episodeguide/S06E09_Number.htm
- Richard Feynman, *QED: The Strange Theory of Light and Matter* (1985); Nobel Prize in Physics 1965
