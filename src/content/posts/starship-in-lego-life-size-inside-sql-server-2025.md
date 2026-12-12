---
title: "SpaceX Starship in Lego. Life Size. Inside SQL Server 2025."
mediumUrl: "https://medium.com/@trevor.dwyer/starship-in-lego-life-size-inside-sql-server-2025-c0da179c1b4b"
subtitle: "28,113,593 bricks, 121.5 metres tall, £3.7 million at LEGO's own prices, and it built in one run."
date: 2026-12-09T15:00:00.000Z
cover: "/starship-in-lego/img/cover.jpg"
tags: ["SQL Server", "Lego", "Animation", "SpaceX"]
era: "Today"
draft: false
---

![SpaceX's Starship built life size in Lego one layer at a time, standing between Big Ben and a Saturn V, with magnifying glasses showing the bricks](/starship-in-lego/img/build.gif)
*12,660 layers, 28,113,593 bricks. Big Ben and Saturn V are to scale.*

---

In [A Blue Whale in Lego. Life Size. Inside SQL Server 2025.](https://sqlartist.github.io/posts/a-blue-whale-in-lego-life-size-inside-sql-server-2025/) I said there was one more Lego project in me and then I'm done with Lego for ever. This is it.

OK, so after the blue whale, which was bigger than big. Compared to the minifigs it would be compared against, it was huge.

Huge means time. The length of time to do anything gets longer. If something goes wrong and a restart is needed, it's much longer. Everything is on edge. You are worried the machine won't hold up. You are worried about disk space. In my case I was running the whole thing from SQL Server, a database, so I had to be sure the database was big enough and that auto grow of the underlying files was set correctly.

Going big adds so much more to be aware of. Disks could fill up, the worst of all the things that can go wrong.

So bearing all that in mind, what do I do?

## Yes, I went for it

A few smaller tests first, because no one is perfect, and it saved me another 4 attempts at restarting.

| Scale | Height | Bricks | Price | Time |
|---|---|---|---|---|
| 1/8 | 15.2 m | 419,427 | £38,792.57 | 104 s |
| 1/4 | 30.4 m | 1,850,469 | £223,273.72 | 377 s |
| 1/2 | 60.8 m | 7,166,844 | £901,327.59 | 1,369 s |
| Life size | 121.5 m | 28,113,593 | £3,659,915.15 | 6,127 s |

The 1/8 test had walls one brick thick. I know I'm not building it, but is one brick thick enough? I made the walls two bricks thick for everything after that.

Pleased to say that I didn't have to restart the full build at all. One run and it was done. 1 hour 42 minutes.

This has never happened before. Another project I've been working on for the last 2 years needs a render every time I change something, and it renders at 7 minutes a frame.

## How big is it?

![The finished Lego Starship beside Big Ben and a Saturn V, with four magnifying glasses showing the bricks at the engine end, the top of the booster, the ship's lower body and the upper body](/starship-in-lego/img/finished.png)
*Big Ben is 96 m. Saturn V was 110.6 m. This is 121.5 m.*

Upright is the only way to see a rocket, alongside other tall things.

The real Starship V3 is 124.4 m. Mine is 121.5 m because that's the height of the model I started from, and I didn't stretch it.

![The headline figures: 28,113,593 bricks, 118,559,554 studs, £3,659,915.15, 12,660 layers and 1 hour 42 minutes](/starship-in-lego/img/numbers.png)

It has more bricks than the whale, 28,113,593 against 27,265,263, and costs less than half as much. The whale is solid. The rocket is a shell two bricks thick, so it has 118 million studs where the whale has 339 million.

The booster is mostly Very Light Bluish Grey, 9,660,919 bricks of it. The ship is mostly Black, 7,008,758 bricks, which is the heat shield.

## Is it really made of bricks?

From that far away it could be any picture of a rocket. So the magnifying glasses in the film show the actual bricks at four places on the way up.

![A close-up of the engine end of the booster where the individual bricks can be seen](/starship-in-lego/img/closeup-engine-end.png)
*The engine end. 5,728 bricks in this picture.*

![A close-up of the top of the booster where the individual bricks can be seen](/starship-in-lego/img/closeup-booster-top.png)
*The top of the booster. 2,299 bricks.*

## Credits

The Super Heavy V3 model is by [Ijsz23 on Sketchfab](https://sketchfab.com/3d-models/spacex-starship-superheavy-v3-12c91924d743465aac22f29ad8ba2e45), used under a [Creative Commons Attribution 4.0 licence](https://creativecommons.org/licenses/by/4.0/) and turned into bricks for this project. The Starship V3 model is also by Ijsz23, from CGTrader.

As for sharing the code, the code is already shared in my [make your own head in Lego](https://sqlartist.github.io/posts/my-head-in-lego-mind-the-gap/) article, so you have everything you need to do whatever you want. The models aren't mine to distribute, and I thank the people who did provide them. If you really want the code, drop me a message and I will share it.

---

I don't think you really can go bigger. Someone suggested in the r/Lego group that I try the Earth. The numbers would be fun to see, certainly. Someone else said the Grand Canyon. Again interesting, but one colour, so not so interesting.

I do think that is it for me and Lego. Well, unless Elon Musk turns round and says "Let's build it".

Trevor (@sqlartist)
