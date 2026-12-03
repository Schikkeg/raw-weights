---
title: "Check yours | HN Radar | RawWeights"
description: "Type your GitHub username to see which companies in this month's Who is hiring thread fit your public repositories, or load the result file you made on your own computer. Nothing is saved or uploaded."
url: "https://rawweights.com/hn-jobs/check.html"
type: page
date: 2026-12-03
---

# Check yours | HN Radar

> Type your GitHub username to see which companies in this month's Who is hiring thread fit your public repositories, or load the result file you made on your own computer. Nothing is saved or uploaded.

## Sections

- Start with your GitHub username
- Use the command line
- How it works
- What a result looks like
- Questions

## Content

-   [Jobs](./index.html)
-   [Insights](./insights.html)
-   [Companies](./company.html)
-   [How this was built](./journey.html)
-   [Check yours](./check.html)

i

-   Your browser asks GitHub for your public repositories. Only GitHub receives the username, the way any site you visit sees your network address. GitHub allows 60 requests an hour from one address.
-   The matching happens on this page. This site only serves the page and two data files (the jobs, and what their Show HN threads say) that are the same for every visitor.
-   Page views and clicks are counted with Microsoft Clarity and the site host's visit counter. What you type and everything shown below (your username, repositories, matches and notes) is masked from them and is not recorded. Your result is never saved in this browser.
-   A note is built on this computer: from a fixed template, or reworded by your browser's built-in AI if it has one (Chrome may download it the first time). Nothing is sent.

Start over

## Use the command line

Runs on your computer and writes a longer note with a local model. Nothing is uploaded. iIt reads only your public repositories, checks the whole Show HN thread with a local model and writes the result to a file on your machine. The file is read in this tab and is not uploaded.

1.  Run this with your username:
    ```
    uv run hnradar radar YOUR-GITHUB-USERNAME --out radar.json
    ```
    
2.  Load the file it wrote (it is read in this tab, not uploaded):
    
    **Drop radar.json here** or
    
     Choose the file
    
    Paste its contents instead
    
    Show my result
    

1.  1Your GitHub
2.  2Your matches
3.  3Your note

## How it works

1.  Step 1
    
    ### Your GitHub
    
    We read the languages and topics of your public repositories. No sign-in.
    
2.  Step 2
    
    ### Your matches
    
    Companies hiring this month are ranked by how well they fit, with the reasons shown.
    
3.  Step 3
    
    ### Your note
    
    A short note you can copy, built from your real work. Edit it before you send.
    

## What a result looks like

Example

**SadServers**Software Engineer

**35**fit score

-   Python
-   JavaScript
-   django
-   queue
-   cli

Hi SadServers team, I am example-developer, a Python and Django developer. A Show HN that links to sadservers.com got two reports that the page stayed on "Waiting for server..." or timed out. My repo django-status-page shows visitors a clear state while a slow backend wakes up. I would start by reading how a new session is started and where it can wait. Would a ten minute call be useful?

Written by hand for this example. A real note says which writer made it. Copy note

## Questions

What is sent, and to whom?

Only your username goes to GitHub's public API, from your browser. The Hacker News data is a file on this site. Your results are not saved or sent anywhere else.

What is the built-in AI?

Some browsers include a small language model that runs on your device. If yours has one, it can write the note. It only sees your repositories and the job post.

What if my browser has no model?

You still get the matches and a template note built from the same facts, and you can use the command line to write a longer note with a local model.
