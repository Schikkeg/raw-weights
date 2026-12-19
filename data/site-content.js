/**
 * RawWeights — Centralized site content
 * Single source of truth for articles used by blog.html and index.html.
 *
 * Fields:
 *   title    — article headline
 *   excerpt  — short description (~1–2 sentences)
 *   date     — display date string
 *   image    — path or URL to hero image
 *   type     — "Guide" | "Blog" | "LinkedIn Article" | "Web Performance"
 *   link     — canonical URL for the article
 *   linkedin — LinkedIn post URL (null if none); used for the LinkedIn carousel
 */
(function () {
  'use strict';
  window.SITE_CONTENT = {
    articles: [
      {
        title: "I Maxed Out the 10-App Limit. There Is Still a Lot to Learn from the Leaderboard",
        excerpt: "Every app I built for the MongoDB hackathon, ranked by score. What flopped, what finally moved the needle, and what I can learn from the people ahead of me. Peak score: 93.",
        date: "Dec 18, 2026",
        image: "./images/mongodb-hackathon-og.png",
        type: "Blog",
        link: "https://rawweights.com/blog/mongodb-hackathon.html",
        linkedin: null
      },
      {
        title: "Plan B Kit: Every Repair Guide Assumes the Job Goes Right",
        excerpt: "Plan B Kit: photograph a home repair and get the tools, what usually goes wrong halfway, the cheap rescue tool to buy on the same trip, and when to stop and call a pro. The idea, the build, and the three bugs that hid behind each other.",
        date: "Dec 17, 2026",
        image: "./images/plan-b-kit/og.jpg",
        type: "Usecase",
        link: "https://rawweights.com/usecase/plan-b-kit.html",
        linkedin: null
      },
      {
        title: "How Pharmacy Pricing Actually Works",
        excerpt: "Follow one prescription from your doctor to the pharmacy counter. PBMs, Reject 75, U&C prices, CMS NADAC and cash options in plain English, with an interactive walkthrough.",
        date: "Dec 5, 2026",
        image: "./images/how-pharmacy-pricing-works-og.png",
        type: "Blog",
        link: "https://rawweights.com/blog/how-pharmacy-pricing-works.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_healthcare-prescriptions-buildinpublic-ugcPost-7535267450603421696-2Ut6/"
      },
      {
        title: ">Show your factory | HN Radar ",
        excerpt: "Watch the same change go through a software factory with and without a gate. Real numbers from the HN Radar build, Qodo hackathon Day 15.",
        date: "Nov 20, 2026",
        image: "./images/factory-og.png",
        type: "Blog",
        link: "https://rawweights.com/blog/factory.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_qodo-goose-ollama-ugcPost-7529728386081157120-dQwX/"
      },
      {
        title: "Agents for Impact: Scope Beats Ambition",
        excerpt: "Joined a team building AI agents that do useful work for real people. Two takeaways: scope beats ambition, and a captain's real job is deciding what not to build.",
        date: "Nov 17, 2026",
        image: "./images/linkedin/agentforimpact.png",
        type: "LinkedIn Article",
        link: "https://www.linkedin.com/posts/shamhc_agentsforimpact-buildwithgemini-learningwithgooglecloud-share-7528572100555677696-n4Hd/",
        linkedin: "https://www.linkedin.com/posts/shamhc_agentsforimpact-buildwithgemini-learningwithgooglecloud-share-7528572100555677696-n4Hd/"
      },
      {
        title: "HN Radar: Keeping a Promise with an Agent That Does the Typing",
        excerpt: "A month-long Qodo hackathon build: type your GitHub name, get three Hacker News hiring companies that fit, and a note citing a real user-reported problem. Week 1 lessons on small vs cloud models and reviewing your own rules.",
        date: "Nov 14, 2026",
        image: "./images/linkedin/hnrador.png",
        type: "LinkedIn Article",
        link: "https://www.linkedin.com/posts/shamhc_adalagent-ugcPost-7527490803129167872-SGwn/",
        linkedin: "https://www.linkedin.com/posts/shamhc_adalagent-ugcPost-7527490803129167872-SGwn/"
      },
      {
        title: "Becoming AI Native: Model, Agent, Harness, Governance",
        excerpt: "A memory-error log pasted into a chatbot shows why context matters. Four layers from The Gen Academy masterclass (model, agent, harness, governance), plus a short video at three depths.",
        date: "Nov 12, 2026",
        image: "./images/linkedin/nativecert.png",
        type: "LinkedIn Article",
        link: "https://www.linkedin.com/posts/shamhc_adalagent-ainative-agenticai-ugcPost-7526710428526231552-4LGn/",
        linkedin: "https://www.linkedin.com/posts/shamhc_adalagent-ainative-agenticai-ugcPost-7526710428526231552-4LGn/"
      },
      {
        title: "Going Back for the Things I Skipped",
        excerpt: "Attending The Gen Academy's Become an AI Native Professional workshop on Diwali morning, with the goal of hands-on depth with OpenAI Codex after mostly working with Claude.",
        date: "Nov 8, 2026",
        image: "./images/linkedin/attend.jpg",
        type: "LinkedIn Article",
        link: "https://www.linkedin.com/posts/shamhc_the-more-i-build-the-more-i-find-the-things-share-7525127970538172417-P1r9/",
        linkedin: "https://www.linkedin.com/posts/shamhc_the-more-i-build-the-more-i-find-the-things-share-7525127970538172417-P1r9/"
      },
      {
        title: "Unslop: I Got Tired of AI Video Slop, So I Built a Daily Feed",
        excerpt: "A rolling 20-day feed of hands-on AI engineering videos that shows its evidence for every pick. Why I built it, how it differs from Karpathy's HackerTube, a playground to run the four-gate filter yourself, and what broke.",
        date: "Nov 6, 2026",
        image: "./images/unslop/og.jpg",
        type: "Usecase",
        link: "https://rawweights.com/usecase/unslop.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_adalagent-aiengineering-agenticai-ugcPost-7524619160346361856-mYHb/"
      },
      {
        title: "Resume Reviews with CodePath: Problem, Action, Result",
        excerpt: "An hour of resume reviews and mock interviews with two students finishing a four-year degree in three. The structure that helps, and how to start in open source.",
        date: "Nov 4, 2026",
        image: "./images/linkedin/cp.png",
        type: "LinkedIn Article",
        link: "https://www.linkedin.com/posts/shamhc_two-students-i-met-last-week-are-finishing-share-7523948510459613184-_cH9/",
        linkedin: "https://www.linkedin.com/posts/shamhc_two-students-i-met-last-week-are-finishing-share-7523948510459613184-_cH9/"
      },
      {
        title: "Ghost Charges: An App That Warns You Before a Free Trial Bills You",
        excerpt: "Built at the Stranger Builds hackathon with Base44. Three rounds of stranger feedback from Trick or Feedback, all acted on, and the lesson that multiple accounts matter most.",
        date: "Oct 31, 2026",
        image: "./images/linkedin/gc.png",
        type: "LinkedIn Article",
        link: "https://www.linkedin.com/posts/shamhc_i-built-an-app-that-warns-you-before-a-free-ugcPost-7522479807322972161-irwZ/",
        linkedin: "https://www.linkedin.com/posts/shamhc_i-built-an-app-that-warns-you-before-a-free-ugcPost-7522479807322972161-irwZ/"
      },
      {
        title: "Your Website Can Now Talk Back to AI: A Beginner's Guide to WebMCP",
        excerpt: "WebMCP lets your website register tools an AI agent can call — search, navigation, deep-links. What it is, how it differs from MCP and Claude, and everything we learned wiring it into a static site.",
        date: "Oct 30, 2026",
        image: "./images/webmcp-launch-og.jpg",
        type: "Blog",
        link: "https://rawweights.com/blog/webmcp-ai-native-site.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_adalagent-ugcPost-7522201045612306432-fk-J/"
      },
      {
        title: "Debrief — Conference Memory & Networking Intelligence ",
        excerpt: "We built Debrief at the same conference where we had the problem. A mobile-first graph-powered app that remembers every person, session, and idea from your conference day. Built at Patch the Conference Hackathon 2024 with FalkorDB, Bright Data, and Qodo.",
        date: "Oct 30, 2026",
        image: "./images/debrief/debrief-og.jpeg",
        type: "Usecase",
        link: "https://rawweights.com/usecase/debrief.html",
        linkedin: null
      },
      {
        title: "Debrief — 9 Hours, 1 Graph, 14 People Remembered ",
        excerpt: "We built a conference networking app at the same hackathon where we needed it. FalkorDB, Bright Data, Qodo — here's exactly what happened, hour by hour",
        date: "Oct 26, 2026",
        image: "./images/debrief/debrief-film-og.jpeg",
        type: "Blog",
        link: "https://rawweights.com/usecase/debrief-film.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_patchtheconference-hackathon-falkordb-ugcPost-7520499707618439171-vCJW/"
      },
      {
        title: "AI Agent Observability — Why 200 OK Lies",
        excerpt: "Traditional monitoring is blind to AI agent failures. Learn the telemetry standards, trace architectures, and interactive tools to actually see what your agent did.",
        date: "Oct 16, 2026",
        image: "./images/observe.png",
        type: "Guide",
        link: "https://rawweights.com/usecase/observability.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_aiagents-observability-mongodb-share-7516937469087580161-8ZkR/"
      },
      {
        title: "Security Twin - From IDOR to a CI Guard",
        excerpt: "A visual build story of Security Twin: reproduce an IDOR in an isolated app copy, detect it in request data, repair it, prove the boundary, and guard against regression.",
        date: "Oct 10, 2026",
        image: "./images/securitytwin-linkedin.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/securitytwin.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_i-spent-a-sometime-today-building-an-ai-attacker-share-7514592153780686848-fKuS/"
      },
      {
        title: "Plumber Lab - Pipeline Security, Visualized ",
        excerpt: "An interactive lab that teaches CI/CD pipeline security through hands-on experience. No prior knowledge needed.",
        date: "Oct 06, 2026",
        image: "./images/plumber-lab.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/plumber-lab.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_i-built-a-product-that-scores-whether-ai-share-7513252327412326400-Zvxd/"
      },
      {
        title: "TrustLens - AI Vendor Trust Scorer",
        excerpt: "Know who you're buying from before you click Add to Cart. TrustLens scores every vendor by trustworthiness — verified claims, fake review detection, real purchase data — in seconds. Built at AI Commerce Gallery Hackathon 2026.",
        date: "Oct 04, 2026",
        image: "./images/trustlens/og.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/trustlens.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_trustlens-aicommercegallery-zoowork-share-7512658035341946882-TgzS/"
      },
      {
        title: "ClaimLens — 3-Agent Fact-Checker ",
        excerpt: "A 3-agent pipeline that shows exactly where a standard AI echoes viral hoaxes. Claim Extractor, Grounder, Verifier. Built in Python and Streamlit after an AI Camp session on grounded agentic pipelines.",
        date: "Sep 24, 2026",
        image: "./images/claimlens/og.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/claimlens.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_a-research-team-audited-75-ai-generated-papers-share-7508810551267958786-ha3c/"
      },
      {
        title: "AI Camp: Co-Scientist & Multi-Agent Architecture ",
        excerpt: "Session notes from AI Camp — Shadab Hussain on Google's Co-Scientist, multi-agent pipelines, and the fluent prose fraud audit finding.",
        date: "Sep 24, 2026",
        image: "./images/og.png",
        type: "Blog",
        link: "https://rawweights.com/blog/aicamp-coscientist.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_a-research-team-audited-75-ai-generated-papers-share-7508810551267958786-ha3c/"
      },
      {
        title: "Briefd — Personal Reply Agent",
        excerpt: "A message arrives. Briefd searches your knowledge base, briefs you if it's a new topic, drafts a reply, and holds it for your approval before anything sends. Built solo for the TrueFoundry Agent Harness Hackathon 2026.",
        date: "Sep 20, 2026",
        image: "./images/briefd/briefd-linkedin.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/briefd.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_trueforge-truefoundry-hackathon-ugcPost-7507225972769837056-7_j7/"
      },
      {
        title: "Durable, Retrievable, and Trustworthy",
        excerpt: "What I learned architecting an agentic pipeline on Temporal, MongoDB Atlas, and Keycard — durability, retrieval, and identity, each owning exactly one layer.",
        date: "Sep 16, 2026",
        image: "./images/temporal-agentic-pipeline.png",
        type: "Blog",
        link: "https://rawweights.com/blog/temporal-agentic-pipeline.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_i-asked-an-engineer-whether-their-tool-could-activity-7506080697342869504-Us_o"
      },
      {
        title: "BuildBridge — Article to GitHub Repo in 30s",
        excerpt: "Paste any technical article or YouTube video. BuildBridge extracts every step, lets you edit, then creates a GitHub repo, Slack notification, Ambiguous task, and a follow-up reminder — in one click. Built solo for a hackathon in one day.",
        date: "Sep 13, 2026",
        image: "./images/buildbridge-linkedin.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/buildbridge-ai.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_reading-a-good-tutorial-and-actually-starting-share-7505001399315980288-6MXL/"
      },
      {
        title: "DebateCast — Two AI Voices. One Live Debate",
        excerpt: "How We built DebateCast in 2 hours at a hackathon — an app where two AI voices debate any topic using live web data. Built with Lovable, ElevenLabs, and Linkup.",
        date: "Sep 05, 2026",
        image: "./images/debatscast.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/debatecast.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_youve-read-both-sides-of-an-argument-youve-share-7502000081772900352-EVbT/"
      },
      {
        title: "LaunchKit — Complete Domain Lifecycle Tool ",
        excerpt: "Your domain already replaces Bitly, Linktree & Google Workspace ($56/mo). LaunchKit makes it easy: AI naming, branded links, email, DNS, security & brand protection. Built on the name.com API.",
        date: "Sep 03, 2026",
        image: "./images/launchkit/01-landing.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/LaunchKit.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_serpdelta-hackathon-buildinpublic-share-7501538642088308736-TvPT/"
      },
      {
        title: "SERP Delta — LLM Knowledge Gap Detector ",
        excerpt: "Detect and score LLM knowledge staleness against live Google search results. Zero infrastructure. One API call between you and the truth.",
        date: "Sep 03, 2026",
        image: "./images/serpdelta.jpeg",
        type: "Usecase",
        link: "https://rawweights.com/usecase/serpdelta.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_apiworldhackathon-git-apitesting-ugcPost-7501175547671236609-j_Rf/"
      },
      {
        title: "SecondEar — Built at the Guava Voice Hackathon ",
        excerpt: "How two people built a silent FDCPA compliance voice agent in two days at the Guava Voice Hackathon. Honest account of the platform, the learnings, and the moments in between.",
        date: "Aug 29, 2026",
        image: "./images/secondear.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/secondear.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_goguava-share-7499883410711228417-E_6d/"
      },
      {
        title: "Drop-Off Oasis: An AI Concierge for the 45-Minute Wait",
        excerpt: "How I built an AI walk concierge so my mom and I could make the most of the 45 minutes between school drop-off and pickup.",
        date: "Aug 26, 2026",
        image: "./images/dropoasis.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/drop-off-oasis.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_buildwithgemini-googlelyria-googleadk-share-7498997988141187072-CQ5l/"
      },
      {
        title: "My Son Doesn't Have a Phone. So I Built Him an AI Morning Alarm.",
        excerpt: "Cloud rate limits during testing, a 7B model that sent JSON to Telegram at 6am instead of cricket news, and the one insight that fixed everything: request shape, not volume, is what triggers rate limits.",
        date: "Aug 24, 2026",
        image: "./images/Daily_news.png",
        type: "Blog",
        link: "https://rawweights.com/blog/openclaw-ollama-agent.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_ai-openclaw-ollama-share-7497863524199616512-4ucp"
      },
      {
        title: "TripRipple — Agent Memory Copilot",
        excerpt: "An AI agent that remembers why every travel decision was made, screens hotel replacements against those constraints, and notifies only the people whose plans depend on what changed. Built at the Mastra Agent Memory Hackathon 2026.",
        date: "Aug 20, 2026",
        image: "./images/tripripple/Linkedin.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/tripripple.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_agentmemory-enterpriseai-elasticsearch-share-7496105716697493504-54rk/"
      },
      {
        title: "Tech Debt Copilot — MongoDB BuildFest SF 2026",
        excerpt: "An AI agent that audits your software stack for End-of-Life packages, CVE exposures, and upcoming deprecations — with full conversation persistence via MongoDB Atlas.",
        date: "Aug 14, 2026",
        image: "./images/techdebt/home.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/tech-debt-copilot.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_tech-debt-copilot-atlas-lifecycle-ugcPost-7494507779974561793-57Gk/"
      },
      {
        title: "Rubik Navigator — Build Guide",
        excerpt: "How I built a Rubik's Cube coach on Replit that teaches your way — formula or free exploration. Framework, packages, architecture, and the loop bug that took five iterations to fix.",
        date: "Aug 12, 2026",
        image: "./images/cube.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/rubik-navigator-guide.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_buildinpublic-learningbydoing-weekendproject-share-7493227787093463041-fYQ8/"
      },
      {
        title: "PanchangChef: Calendar-Aware Indian Recipe AI on Snowflake",
        excerpt: "How I built an AI chef that reads the Hindu ritual calendar, enforces Sattvic fasting rules, and matches your pantry to 305 Indian recipes — inside Snowflake Cortex.",
        date: "July 31, 2026",
        image: "./images/panchangchef-og.jpg.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/panchangchef-guide.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_buildinpublic-snowflake-cortexai-share-7488974821155078144-0DN_/"
      },
      {
        title: "AgentIntel: I Built a Multi-Agent Swarm to Diagnose AI Visibility",
        excerpt: "How I built a 7-agent swarm at a hackathon that scrapes websites, benchmarks competitors, and generates AEO/GEO recommendations — with Band, Guild, and Actian wired in.",
        date: "July 24, 2026",
        image: "./images/agentintel-og.jpeg",
        type: "Usecase",
        link: "https://rawweights.com/usecase/agentintel-guide.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_agentintel-aeo-geo-activity-7486646388059951104-Qn6E"
      },
      {
        title: "CareerWiki: I Built a Local AI That Knows My Entire Career",
        excerpt: "How I built a local-first AI career knowledge base that ingests 25 years of documents and generates tailored resumes in minutes — with zero cloud data.",
        date: "July 23, 2026",
        image: "./images/careerwiki-og.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/careerwiki-guide.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_localai-ollama-buildinpublic-share-7485988520810131456-a8Mh/"
      },
      {
        title: "The Compiler | LLM Wiki ",
        excerpt: "Karpathy's LLM Wiki explained as a compiler: raw sources go in, compiled wiki pages come out. Understand ingest, query, lint — and when pre-compiled knowledge beats RAG.",
        date: "July 16, 2026",
        image: "./images/wiki.png",
        type: "Guide",
        link: "https://rawweights.com/guide/llm-wiki-compiler.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_karpathyllmwiki-aiarchitecture-knowledgemanagement-share-7483423035459534848-AciU/"
      },
      {
        title: "ShadowShield AI — Chrome Extension Experiment  ",
        excerpt: "A Chrome extension that replaces your real personal data with safe stand-ins before AI chatbots see it, then swaps real values back in the response.",
        date: "July 12, 2026",
        image: "./images/shadowshield.png",
        type: "Usecase",
        link: "https://rawweights.com/usecase/shadowshield-ai.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_googlechrome-share-7482282008845680640-B-0z/"
      },
      {
        title: "The Blueprint — Threat Modeling AI Systems Before You Build ",
        excerpt: "How security engineers think before a single line of code is written. STRIDE, trust boundaries, and a hands-on AI threat model using a healthcare AI assistant — from GenAcademy with Harsh (Cloudflare).",
        date: "July 05, 2026",
        image: "./images/stride.png",
        type: "Guide",
        link: "https://rawweights.com/guide/ai-security-threat-model.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-aisecurity-threatmodeling-share-7479716178052096001-m1nP/"
      },
      {
        title: "The Red Team Brief — AI Threat Playbook for Agentic Systems ",
        excerpt: "The Stack Autopsy showed you why conventional security approaches miss the agentic threat model. This is the attacker's full playbook — OWASP LLM Top 10, the Triple Threat risk model, and hands-on walkthroughs of PromptFoo, NeMo Guardrails, and Microsoft Presidio.",
        date: "July 04, 2026",
        image: "./images/playbook.png",
        type: "Guide",
        link: "https://rawweights.com/guide/ai-security-redteam-brief.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-aisecurity-llmsecurity-share-7479313067663650816-8l9z/"
      },
      {
        title: "VocabForge: What Actually Happens When You Fine-Tune",
        excerpt: "A build log. 90 training examples, 6 real failures, one working model running locally. What fine-tuning looks like when theory meets practice.",
        date: "July 02, 2026",
        image: "./images/vocabforge.png",
        type: "Guide",
        link: "https://rawweights.com/usecase/vocabforge-fine-tuning-guide.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_fine-tuned-modellocal-inferencehabit-tracking-ugcPost-7478393217281847296-NZD_/"
      },
      {
        title: "Fine-Tuning Part 2: The Production Protocol ",
        excerpt: "What happens after you train? LoRA deployment paths, RL alignment methods, synthetic data, GPU cost tiers, distillation, and Ollama — the full production playbook.",
        date: "June 28, 2026",
        image: "./images/proddeploy.png",
        type: "Guide",
        link: "https://rawweights.com/guide/fine-tuning-production.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_machinelearning-ai-llm-activity-7477249460524277760-v21e"
      },
      {
        title: "Fine-Tuning LLMs: The Specialist Protocol",
        excerpt: "When should you fine-tune an LLM — and when is it overkill? A visual guide covering knowledge gaps, behavioral gaps, RAG vs fine-tuning, RAFT, SFT, and preference optimization.",
        date: "June 27, 2026",
        image: "./images/spectrum.png",
        type: "Guide",
        link: "https://rawweights.com/guide/fine-tuning-llm-guide.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_ai-llms-machinelearning-activity-7476879607988670466-Bm_B"
      },
      {
        title: "SentTriage — Behavioral Email Classifier",
        excerpt: "Most email filters ask what an email is about. SentTriage asks what it requires from you. A builder's log: 6 buckets, 8 behavioral signals, 5 prompt iterations, and what the eval loop actually taught me.",
        date: "June 25, 2026",
        image: "./images/senttriage.png",
        type: "Guide",
        link: "https://rawweights.com/usecase/sent-triage.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_svaihub-aicamp-buildinpublic-activity-7476162673206906880-dxIu"
      },
      {
        title: "The Iteration Machine ",
        excerpt: "Six AI practitioners share what it actually takes to build agents that improve: the observation loop, calibrated evals, simulation, model-independent harnesses, and efficient training.",
        date: "June 23, 2026",
        image: "./images/iteration.png",
        type: "Guide",
        link: "https://rawweights.com/usecase/iteration-machine.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_nubank-svai-aicamp-share-7475445541116694528-NikD/"
      },
      {
        title: "The Proving Ground ",
        excerpt: "Why benchmarks lie, what modern AI eval actually looks like, and how to build the measurement layer your system deserves — RAGAS, G-Eval, cascade math, coverage matrices, and the Iron Triangle.",
        date: "June 22, 2026",
        image: "./images/proving.png",
        type: "Guide",
        link: "https://rawweights.com/tools/eval-proving-ground.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_we-buy-cars-knowing-theyve-been-crash-tested-activity-7475055975343775744-7rIU"
      },
      {
        title: "The Signal Memory Problem  ",
        excerpt: "Why B2B AI agents forget everything between sessions — and how Mem0 fixes deduplication, contradiction management, and graph retrieval without you rebuilding it from scratch.",
        date: "June 21, 2026",
        image: "./images/memo.png",
        type: "Guide",
        link: "https://rawweights.com/usecase/mem0-b2b-signal-memory.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-mem0-b2bai-activity-7474427956254277632-Oths"
      },
      {
        title: "The Production Checklist: From Demo to Live ",
        excerpt: "Four pillars, one real case study (Eikos Health), and an interactive checklist for shipping AI applications to production — no hand-waving.",
        date: "June 19, 2026",
        image: "./images/checklist.png",
        type: "Guide",
        link: "https://rawweights.com/usecase/production-readiness-checklist.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-ai-machinelearning-activity-7473796842556923904-z923"
      },
      {
        title: "The Builder's Map: Practical Decisions for Voice AI with ElevenLabs ",
        excerpt: "Five decisions that shape every voice agent deployment — from which build path to choose, through the real enterprise questions nobody covers in a demo.",
        date: "June 18, 2026",
        image: "./images/elevenlabs.png",
        type: "Guide",
        link: "https://rawweights.com/guide/elevenlabs-builders-map.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-voiceai-elevenlabs-activity-7473451233601830912-8BDR/"
      },
      {
        title: "Agentic Scheduling Without Calendar Access — ContextCal",
        excerpt: "How ContextCal replaces 3 hours of email back-and-forth with a link — parsing multilingual availability, normalizing timezones, and computing meeting overlap without ever touching a calendar API.",
        date: "June 17, 2026",
        image: "./images/contextcal.png",
        type: "Guide",
        link: "https://rawweights.com/guide/contextCal.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-langgraph-nebiusai-activity-7473182479202308096-TvSx"
      },
      {
        title: "AG2 Beta — Session Quick Reference",
        excerpt: "10 concepts from the AG2 Beta hands-on workshop with Vasily Radostev. Click the session map to explore each concept, then try them live on the playground.",
        date: "June 16, 2026",
        image: "./images/ag2.png",
        type: "Guide",
        link: "https://rawweights.com/guide/ag2-quickref.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_ag2-aiagents-genai-activity-7472826958184218624-1coU"
      },
      {
        title: "MCP: The Practitioner's Playbook",
        excerpt: "Part 2 of MCP on RawWeights — authentication patterns, transport layer, the full 4-capability map including Sampling, security threats, and a decision gate for when MCP makes sense.",
        date: "June 14, 2026",
        image: "./images/mcp_practise.png",
        type: "Guide",
        link: "https://rawweights.com/guide/mcp-practitioner-playbook.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_mcp-the-practitioners-playbook-rawweights-activity-7472168088621207552-HVPX"
      },
      {
        title: "Blueprint: How an Agent Rebuilds a Website From the Ground Up",
        excerpt: "You handed an AI a prompt and got a redesigned website. Here's what actually happened inside the agent — and how to build one that does it reliably.",
        date: "June 13, 2026",
        image: "./images/sitetransform.png",
        type: "Guide",
        link: "https://rawweights.com/guide/agent-blueprint-site-transform.html",
        linkedin: null
      },
      {
        title: "The AI Security Stack Autopsy",
        excerpt: "CSPM, pen tests, IAM, SOC — five tools already running on your site, five reasons none of them can see what an AI content agent does.",
        date: "June 13, 2026",
        image: "./images/autospy.png",
        type: "Guide",
        link: "https://rawweights.com/guide/ai-security-stack-autopsy.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_agenticai-aisecurity-devsecops-activity-7464004601097392128--Crr/"
      },
      {
        title: "The Agent Autonomy Dial",
        excerpt: "Five levels of AI autonomy, two axes of control — an interactive framework for deciding how much should an AI agent decide vs. when humans stay in the loop.",
        date: "June 13, 2026",
        image: "./images/dial.png",
        type: "Guide",
        link: "https://rawweights.com/guide/agent-autonomy-dial.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-activity-7471818327863242752-mBvj/"
      },
      {
        title: "Document Intelligence — The Complete LlamaIndex Stack",
        excerpt: "Parser selection, citation trust, and production readiness — the three layers of document intelligence that most RAG tutorials skip.",
        date: "June 12, 2026",
        image: "./images/llama.png",
        type: "Guide",
        link: "https://www.rawweights.com/guide/llamaindex-document-intelligence.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-llamaindex-documentai-activity-7471099532622274561-PxpJ/"
      },
      {
        title: "The Invisible Recall — Building a Passive Food Safety Watchdog",
        excerpt: "How we built a GraphRAG food safety system that silently monitors 29,000+ FDA and USDA recalls and alerts households before they know to ask.",
        date: "June 10, 2026",
        image: "./images/passive.png",
        type: "Guide",
        link: "https://www.rawweights.com/guide/passive-safety-watchdog.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_passive-watch-dog-activity-7470730452576874497-srAo/"
      },
      {
        title: "The Retrieval Playbook — 6 RAG Search Strategies",
        excerpt: "Six query types. Six retrieval strategies. Know which play to call — explained simply with real healthcare examples.",
        date: "June 09, 2026",
        image: "./images/pinecone_slide.png",
        type: "Guide",
        link: "https://rawweights.com/guide/pinecone-retrieval-playbook.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_pinecone-pinecone-rag-activity-7470335349223755777-xQ9k/"
      },
      {
        title: "RAG Architect's Studio — Context Budget & Pattern Matcher",
        excerpt: "Two interactive tools: allocate your context window like a budget, then match your use case to the right RAG pattern.",
        date: "June 07, 2026",
        image: "./images/ragad_slide.png",
        type: "Guide",
        link: "https://rawweights.com/guide/rag-architects-studio.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_in-college-we-all-knew-someone-whod-fill-activity-7469646186610630656-kOU6/"
      },
      {
        title: "RAG Pipeline Toolkit — Design, Tune & Debug",
        excerpt: "Interactive RAG pipeline toolkit — chunk size, top-K, embedding model picker, retrieval strategy, 12 debug signals, and a 20-point pre-launch checklist.",
        date: "June 06, 2026",
        image: "./images/rag_slide.png",
        type: "Guide",
        link: "https://rawweights.com/guide/rag-pipeline-toolkit.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-rag-activity-7469272786025222147-3wK-/"
      },
      {
        title: "Beyond Classical RL: How LLMs Are Actually Trained",
        excerpt: "What classical RL doesn't cover when training frontier LLMs — RLVR, reward hacking, multi-environment training, GRPO, and RLHF explained with interactive sandboxes.",
        date: "June 05, 2026",
        image: "./images/nvidia_slide.png",
        type: "Blog",
        link: "https://rawweights.com/blog/nvidia-llm-post-training.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_machinelearning-datascience-deeplearning-activity-7431542124044779521-Aow7/"
      },
      {
        title: "What Voice AI Gets Right — Insights from Building at Scale",
        excerpt: "11 insights that shift how you think about product metrics, latency, data flywheels, and building with AI — drawn from the engineering reality of a 1M-user voice AI product.",
        date: "June 04, 2026",
        image: "./images/voice_slide.png",
        type: "Blog",
        link: "https://rawweights.com/blog/voice-ai-insights.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_genacademy-wisprflow-activity-7468536597190393856-EqHn/"
      },
      {
        title: "ThreatScope Analytics — Building in Public: Week 1",
        excerpt: "ThreatScope Analytics — free IP threat intelligence for agencies and startups who can't afford enterprise security tools yet.",
        date: "June 02, 2026",
        image: "./images/intro_slide.png",
        type: "Blog",
        link: "https://rawweights.com/blog/threatscope.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_agenticai-aisecurity-devsecops-activity-7464004601097392128--Crr/"
      },
      {
        title: "The Digital Colleague: Professional Automation with Coding Agents",
        excerpt: "Explore the evolution of AI agents from simple autocomplete tools to independent digital colleagues capable of 100-hour autonomous projects.",
        date: "June 01, 2026",
        image: "./images/codex.png",
        type: "Blog",
        link: "https://rawweights.com/blog/digital-colleague-masterclass.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_the-digital-colleague-professional-automation-activity-7467385964458487808-68aY/"
      },
      {
        title: "Architecting Autonomy: A Strategic Framework for Agentic AI",
        excerpt: "A deep dive into the evolution of automation, the levels of AI autonomy, and the frameworks required to build resilient autonomous systems.",
        date: "May 31, 2026",
        image: "./images/agenticstrategy.png",
        type: "Blog",
        link: "https://rawweights.com/blog/agentic-architecture-strategy.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_aiarchitecture-agenticautomation-aiautonomy-activity-7466985010642972672-lKeo/"
      },
      {
        title: "Agentic AI: Best Practices & Architecture",
        excerpt: "A guide to the Agentic AI ecosystem, featuring tech stack breakdowns, model selection frameworks, and prompting best practices.",
        date: "May 30, 2026",
        image: "./images/agentic.png",
        type: "Blog",
        link: "https://rawweights.com/blog/ai-stack-practices.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_zoom-linkedin-nanobanano-activity-7442003615625609217-_02X/"
      },
      {
        title: "The Liquid Software Supply Chain",
        excerpt: "An interactive architectural guide to the JFrog Platform. Explore how Artifactory, Xray, AI Catalog, and Connect secure your software supply chain.",
        date: "May 19, 2026",
        image: "./images/jfrog.png",
        type: "Guide",
        link: "https://rawweights.com/guide/jfrog.html",
        linkedin: null
      },
      {
        title: "The Agentic Web Architecture",
        excerpt: "Explore our interactive guide to the Model Context Protocol (MCP). Learn how to solve the N x M integration problem and build self-evolving AI agents.",
        date: "May 16, 2026",
        image: "./images/mcp.png",
        type: "Guide",
        link: "https://rawweights.com/guide/mcp.html",
        linkedin: null
      },
      {
        title: "BioLogic: AI-Powered OSINT Dashboard - Hackathon Pitch",
        excerpt: "An under-the-hood look at BioLogic, a real-time OSINT health intelligence dashboard integrating React, Node, Java MCP tools, and Gemini AI.",
        date: "May 9, 2026",
        image: "./images/biologic.jpg",
        type: "Blog",
        link: "https://rawweights.com/blog/biologic-osint.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_agenticaibootcamp-builtinpublic-playwright-activity-7467866006120484864-uZ6m/"
      },
      {
        title: "SF Bay Area AI Meetup: Hybrid Search Debates & Meeting the Cohort",
        excerpt: "A down-to-earth recap of the Pinecone & The Gen Academy AI Meetup in SF — hybrid search debates, meeting the Mastering Agentic AI cohort, and MCP server updates.",
        date: "May 6, 2026",
        image: "./images/aish.png",
        type: "Blog",
        link: "https://rawweights.com/blog/ai_meetup_sfmay6_takeaways.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_agenticai-physicalai-robotics-activity-7465324745673162752-Y9-9/"
      },
      {
        title: "The Reality of Agentic Engineering: Insights from AI Dev 26",
        excerpt: "What happens when you put 25,000 tools in the hands of AI agents? Dive into my AI Dev 26 conference recap for hands-on insights and the hard questions about multi-agent sandboxing.",
        date: "Apr 29, 2026",
        image: "./images/Sham_Andrew.png",
        type: "Blog",
        link: "https://rawweights.com/blog/ai_dev_2026_takeaways.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_aidev26-softwareengineering-ai-activity-7455517710118985730-yu73/"
      },
      {
        title: "From Auto-Complete to Custom Assistant: A Visual Guide to LLM Post-Training",
        excerpt: "Discover how to move beyond basic RAG with our new interactive, visual guide to LLM post-training. Step-by-step infographics on data preparation, DPO training, model merging, and test-time compute.",
        date: "Apr 13, 2026",
        image: "./images/ptl.jpg",
        type: "Blog",
        link: "https://rawweights.com/blog/from-auto-complete-to-custom-assistant.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_buildinpublic-agenticai-promptengineering-activity-7466688513908953089-6Yu6/"
      },
      {
        title: "The Architect's Illusion: Why AI is Transforming Jobs, Not Erasing Them",
        excerpt: "A visual exploration of the shift from deterministic programming to probabilistic AI. Discover why the limitations of the Universal Approximation Theorem are creating new opportunities.",
        date: "Apr 06, 2026",
        image: "./images/uat.jpg",
        type: "Blog",
        link: "https://rawweights.com/blog/uat.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_supplychain-mlops-devsecops-activity-7462407948896522240-XrCI/"
      },
      {
        title: "Guide to RAG (Retrieval-Augmented Generation)",
        excerpt: "Learn the architecture, chunking strategies, limitations, and evaluation metrics for AI models. Tailored for Developers, PMs, and Beginners.",
        date: "Apr 04, 2026",
        image: "./images/rag.jpg",
        type: "Guide",
        link: "https://rawweights.com/guide/rag.html",
        linkedin: null
      },
      {
        title: "From Asset Selectors to Liquid Synthesis: The Bicycle Math of Reinforcement Learning",
        excerpt: "Explore an interactive Deep Reinforcement Learning playground that teaches the math behind AI. Discover how continuous policy gradients could transform the web.",
        date: "Mar 29, 2026",
        image: "./images/rel.jpg",
        type: "Blog",
        link: "https://rawweights.com/blog/learning-bicycle-math-driving-ai-evolution.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_in-college-we-all-knew-someone-whod-fill-activity-7469646186610630656-kOU6/"
      },
      {
        title: "From Plato to Profile Pictures: Unpacking Deep Generative Models",
        excerpt: "A comprehensive, interactive masterclass on Deep Generative Modeling. Explore Unsupervised Learning, Autoencoders, VAEs, GANs, and Cycle GANs.",
        date: "Mar 23, 2026",
        image: "./images/dgm.jpg",
        type: "Blog",
        link: "https://rawweights.com/blog/variational_breakthrough.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_ai-machinelearning-deeplearning-activity-7428441739536805888-H8iw/"
      },
      {
        title: "Why Computer Vision is the New Business Intelligence",
        excerpt: "How do machines actually see? Explore the Tesla vs. Waymo pure vision debate and learn how B2B companies use CNNs to unlock powerful new business metrics.",
        date: "Mar 15, 2026",
        image: "./images/cnnarchi.jpeg",
        type: "Blog",
        link: "https://rawweights.com/blog/grayscale_logic.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_computervision-deeplearning-machinelearning-activity-7439061201247965184-JPDF/"
      },
      {
        title: "Teaching a Java App to Hear the Heartbeat of the Server",
        excerpt: "Your own data is the best teacher. Discover why building a local neural network from scratch gives you the visibility needed to navigate the AI era.",
        date: "Mar 08, 2026",
        image: "./images/java_ai_exp.png",
        type: "Blog",
        link: "https://rawweights.com/blog/teaching-a-java-app-to-hear-the-heartbeat-of-the-server.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_artificialintelligence-softwareengineering-activity-7457708599331545088-XTLF/"
      },
      {
        title: "Visualizing AI: An Interactive Journey from RNNs to Transformers",
        excerpt: "Explore the evolution of sequence models — from RNNs to Transformers — with 13 hands-on interactive visualizers.",
        date: "Mar 01, 2026",
        image: "./images/transformer.png",
        type: "Blog",
        link: "https://rawweights.com/blog/visualizing-ai-rnns-to-transformers.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_rnns-transformers-engineering-activity-7436331624633548800-91Vg/"
      },
      {
        title: "Achieving Domain-Wide Core Web Vitals Consistency",
        excerpt: "Optimizing a single page for performance is tactical. Sustaining domain-wide Google Core Web Vitals passing across Mobile and Desktop is operational.",
        date: "Feb 24, 2026",
        image: "./images/vital.jpg",
        type: "Web Performance",
        link: "https://rawweights.com/blog/webvital.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_websiteperformance-corewebvitals-frontendarchitecture-activity-7432191881373024256-mjAl/"
      },
      {
        title: "Bridging the Gap Between ML Theory and Intuition: An Interactive Sandbox",
        excerpt: "Discover how our AI & ML Master Playground bridges the gap by turning static equations into dynamic, tactile experiences you can build, break, and manipulate in real-time.",
        date: "Feb 22, 2026",
        image: "./images/sandbox.png",
        type: "Blog",
        link: "https://rawweights.com/blog/bridging-the-gap-between-ml-theory-and-intuition-in-interactive-sandbox.html",
        linkedin: "https://www.linkedin.com/posts/shamhc_artificialintelligence-machinelearning-llm-activity-7434154839057637376-SIUg/"
      },
      {
        title: "Building a Tiny AI in Your Browser (No Python Required)",
        excerpt: "LLMs aren't magic — they're math. I built the Atomic GPT Playground: a pure JavaScript Decoder-Only Transformer. No Python, no GPUs, and no servers.",
        date: "Feb 14, 2026",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800",
        type: "LinkedIn Article",
        link: "https://www.linkedin.com/pulse/building-tiny-ai-your-browser-python-required-hassan-chikkegowda-nxroc",
        linkedin: "https://www.linkedin.com/pulse/building-tiny-ai-your-browser-python-required-hassan-chikkegowda-nxroc"
      },
      {
        title: "Why I paused the advanced AI rush to build a simple regression tool",
        excerpt: "Why is your model failing? Usually it's not the architecture — it's a lack of intuition for the Learning Rate and the Cost Function.",
        date: "Feb 8, 2026",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800",
        type: "LinkedIn Article",
        link: "https://www.linkedin.com/pulse/why-i-paused-advanced-ai-rush-build-simple-regression-sham-sundar-v0dcc/",
        linkedin: "https://www.linkedin.com/pulse/why-i-paused-advanced-ai-rush-build-simple-regression-sham-sundar-v0dcc/"
      },
    ]
  };
})();
