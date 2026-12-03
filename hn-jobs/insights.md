---
title: "HN Radar Insights: stacks and remote | RawWeights"
description: "Top technologies, remote share and how complete the posts are in the Hacker News Who is hiring thread. Counts from public data, with the limits stated."
url: "https://rawweights.com/hn-jobs/insights.html"
type: page
date: 2026-12-03
---

# HN Radar Insights: stacks and remote

> Top technologies, remote share and how complete the posts are in the Hacker News "Who is hiring?" thread. Counts come from public data, with the limits stated.

The numbers are computed in the browser from `data/jobs.json` each time the page loads, so this file lists what the page covers instead of copying counts that change with every crawl.

## Sections

- **Top technologies**: posts naming each technology. A post counts once per technology, and each name links to the matching posts in the jobs search.
- **Remote or not**: share of posts that say remote, on-site or hybrid.
- **What posts leave out**: how many posts name a recognised technology, include a job link, and so on.

## Limits

Counts are only as good as the parser. Technologies are matched from a fixed list, and a missing field means the post did not say, not that the answer is no. Link checks come from urlscan.io; "no known reports" is not a guarantee.

## Data and related pages

- Jobs (JSON): https://rawweights.com/data/jobs.json
- [Jobs](https://rawweights.com/hn-jobs/): search the thread
- [Companies](https://rawweights.com/hn-jobs/company.html)
