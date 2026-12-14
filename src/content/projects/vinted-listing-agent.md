---
title: Vinted listing agent
summary: Photos in, honest draft listings out. It never presses publish.
status: live
date: 2026-12-01
tags: [claude-code, agents, automation]
repo: https://github.com/julieryan-creator/vinted-listing-agent
featured: true
draft: true
---

<!-- DRAFT written from the repo's README and CLAUDE.md. Check every line sounds like you, then set draft: false. -->

## Why I built it

I had a pile of clothes I meant to sell and never did. The selling part isn't the problem. It's the photographing, measuring, working out a price and writing yet another description that stops me. That felt like exactly the kind of fiddly, repetitive job an agent should take off my hands, as long as I stayed in charge of what actually goes live.

<!-- TODO: add the real trigger. How big was the pile? How long had it sat there? -->

## What it does

I take 3–5 photos of each item, with the size label as the last shot, and they sync to a folder on my Mac. Then I run one command in Claude Code, and for each item it:

- works out the brand, type, size, colour, material and condition from the photos, including any flaws
- looks up similar items on Vinted and prices from the median (or a little under it if I want a quick sale)
- writes a short title and an honest description, with no hype and no emoji
- fills in Vinted's Sell form in Chrome and **saves it as a draft**
- moves the photos into a "listed" folder and logs the item

At the end I get a short summary: what it drafted, what it skipped and why, and anything I should double-check. Then I read the drafts and publish the ones I'm happy with myself.

## How I built it

The whole thing is a Claude Code workflow rather than an app. There's one small Python script that groups photos into items by the time they were taken: a gap of more than 90 seconds means a new item. Everything else is a set of instructions in a `CLAUDE.md` file, plus a slash command that runs them one item at a time, driving Chrome through the Claude in Chrome extension.

Most of the work went into the rules, not the code. The agent never presses Publish, never touches messages, offers or payments, and goes at a human pace, one item at a time. If it isn't sure about the brand, size or condition, it skips the item and tells me why instead of guessing. If Vinted shows a captcha, a login prompt or any warning, it stops and hands back to me.

## What I learned

- **The rules are the product.** Writing down exactly what the agent must never do took longer than anything else, and it's the part I trust most.
- **Drafts are the right boundary.** Stopping one step short of publishing means I get nearly all the time saving and keep the final say.
- **Skipping beats guessing.** An honest "I couldn't read the size tag" is far more useful than a confident wrong listing.

<!-- TODO: add what happened when you ran it on real items. How many drafts, how many skips, how close were the prices, and what you changed afterwards? log.csv has no runs yet. -->
