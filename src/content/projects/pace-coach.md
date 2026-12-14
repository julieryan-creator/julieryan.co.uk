---
title: Pace Coach
summary: Music that speeds up when you fade and relaxes when you push too hard.
status: live
date: 2026-12-01
tags: [running, expo, typescript, experiment]
# repo: add https://github.com/julieryan-creator/pace-coach once the repo is public
draft: true
---

<!-- DRAFT written from the repo's README. Check every line sounds like you, then set draft: false. -->

## Why I built it

When I'm following a training plan I'm given a target pace, say 5:45 per km, and I'm terrible at holding it. I go off too fast when I feel good and fade when I'm tired. The apps I use either have a voice talking over my music or make the music follow my stride, which means it fades right along with me.

But runners already run to the beat without thinking about it. So what if the music itself did the coaching, and led me back to my target pace instead of following me?

## What it does

Pace Coach is a phone app that reads my live pace from GPS and compares it with my target. If I'm on pace, the track plays normally. If I drop off, it gradually quickens, up to 10% faster. If I surge, it relaxes. There's no voice in my ear and no code to learn: the music I'm running to just moves.

It also runs an A/B test on me. Each run is randomly given either adaptive music or classic spoken cues ("6:10. Target 5:45. Speed up."), with the same track in both. Afterwards it shows the share of time I spent within my target band, so I can see which style actually keeps me on pace.

## How I built it

It's an Expo and TypeScript app built with Claude Code. I'm a PM, not an engineer, so I kept all the logic in small, pure functions with unit tests, separate from the screens, and every threshold in one config file so I can tune it after a real run.

A few details that took real thinking:

- **Raw GPS pace is too jumpy to coach from**, so it ignores inaccurate points and uses a 30-second rolling average.
- **No coaching for the first minute or 200 m**, so I can settle in.
- **The speed changes by at most 1% a second**, so the music breathes rather than lurches, and pitch is preserved so it sounds quicker, not higher.

I wanted it to work with my own Spotify music, so I checked every major streaming service. None of them lets another app change a track's tempo, because streaming licences don't allow it. So the app plays an original 160 bpm track that I generate with a script, and the real version would have to be built with a music service.

## What I learned

- **My first version was just Runna.** Spoken pace cues worked, but someone already does that well. The idea worth building was coaching through the music, and I'd buried it at step 4 of my roadmap.
- **A code means nothing in isolation.** My second attempt played bursts of faster or slower beats over my own music. They sounded good, but you only ever hear one at a time, so "fast" has nothing to be fast relative to.
- **Smoothing has a cost.** Because pace is a 30-second average, stopping at a traffic light drags me out of my band for about 30 seconds and can trigger a "speed up". Auto-pause is the likely fix.
- **Build the measurement in from day one.** With one runner, the A/B results will only ever be directional, but at least every run counts.

<!-- TODO: add the A/B results once you have some real runs, and link the Spotify Running Mode teardown when it's published. -->
