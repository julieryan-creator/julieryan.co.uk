---
title: Funnel teardown generator
summary: Point it at a signup flow and get a growth teardown back, judged against my own checklist.
status: in-progress
date: 2026-12-07
tags: [growth, claude-api, playwright]
# repo: add the GitHub URL once the repo is public
draft: true
---

<!-- DRAFT written from the project's SPEC.md, since there's no README yet. Check every line sounds like you, then set draft: false. -->

## Why I'm building it

Writing growth teardowns is a big part of how I think as a PM. I map a product's funnel, find where people get stuck and suggest experiments to fix it. The first pass is slow and mechanical, though, and generic AI teardowns are weak: they're full of advice that would fit any product.

So I'm building a tool that does the first pass for me, using **my own checklist**, so the output reflects my judgement instead of best-practice filler.

## What it will do

You run one command with a product's URL. The tool:

- visits the public landing, pricing and signup pages, stopping at the signup form and never submitting it
- takes screenshots and counts simple things it can measure reliably, like form fields, single sign-on buttons and calls to action above the fold
- checks each stage against my checklist with Claude, marking each check pass, partial or fail with evidence, and saying "not observable" rather than inventing a finding
- suggests 5–8 experiments tied to the checks that failed, each with a hypothesis, a metric and an ICE score
- writes it all up as a Markdown teardown, including a section on what it couldn't see

## How I'm building it

It's Node and TypeScript, using Playwright to visit the pages and the Claude API to analyse the screenshots and text. The checklist lives in its own Markdown file that the code reads, so I can improve the checks without touching the code. Claude's answers come back as structured data that's validated before it's turned into a report.

It plays by strict rules: it only looks at public pages, respects robots.txt, keeps to a handful of page loads, and never creates accounts or tries to get past bot detection.

## What I'm hoping to learn

The real test is an evaluation step. I've written a teardown of Spotify Running Mode by hand, and I'll compare the tool's version with mine: what it caught, what it missed and what it spotted that I didn't. Each round should make the checklist sharper.

<!-- TODO: update as it progresses: the first real teardown, evaluation results, and what changed in the checklist. -->
