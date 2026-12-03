---
title: "HN Radar: Who is hiring, searchable | RawWeights"
description: "Search and filter the Hacker News Who is hiring thread by company, role, stack and remote. Parsed from public posts; every row links to the original comment."
url: "https://rawweights.com/hn-jobs/"
type: page
date: 2026-12-03
---

# HN Radar: Who is hiring, searchable

> Search and filter the Hacker News "Who is hiring?" thread by company, role, stack and remote. Posts are parsed into fields automatically, so parsing can be wrong. Every row links to the original comment.

The job list is rendered in the browser from machine-readable data, so this file describes the page instead of copying a snapshot that goes stale with every crawl.

## What you can do

- Full-text search over the posts (a jobs-only Pagefind index).
- Filter by remote or on-site, month, and technologies (pick several to require all of them).
- Open a row to see the parsed fields (company, role, location, stack, job link) and the link to the original Hacker News comment.
- Open a company page for its Show HN posts and what their users said.

## Get the data

- Jobs (JSON): https://rawweights.com/data/jobs.json — one entry per post with `comment_id`, `company`, `role`, `location`, `remote`, `work_mode`, `stack`, `url` and the raw post text.
- Show HN signals (JSON): https://rawweights.com/data/signals.json — per-job status and evidence from Show HN threads.
- Page: https://rawweights.com/hn-jobs/

## Related pages

- [Insights](https://rawweights.com/hn-jobs/insights.html): top technologies, remote share, how complete the posts are
- [Companies](https://rawweights.com/hn-jobs/company.html): a company's hiring post, Show HN posts and user comments
- [Check yours](https://rawweights.com/hn-jobs/check.html): match your public GitHub work to this month's posts
- [How this was built](https://rawweights.com/hn-jobs/journey.html): build story (coming soon)
