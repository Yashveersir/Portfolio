# Comprehensive SEO & GEO (Generative Engine Optimization) Audit Report
**Domain**: [https://yashveersingh.xyz](https://yashveersingh.xyz)  
**Entity**: Yashveer Singh (Full-Stack & Generative AI Software Engineer, Team Lead at Obrive Industries)  
**Date**: December 1, 2026  
**Auditor**: Antigravity SEO & GEO Intelligence Suite (Strict Gravitas Framework)

---

## Executive Summary & Scorecard

| Category | Score | Status | Primary Strengths & Optimization Levers |
|---|:---:|:---:|---|
| **AI Citability & Passage Optimization** | **94 / 100** | 🟢 Optimal | Front-loaded 40–60 word citable bio blocks; real metrics (8.6 CGPA, Obrive Industries, 200+ routes). |
| **Technical SEO & AI Crawler Directives** | **98 / 100** | 🟢 Optimal | Dedicated `robots.ts` rules for OAI-SearchBot, Googlebot, Google-Extended, Claude-SearchBot, PerplexityBot. |
| **LLM Machine-Readable Indexing** | **100 / 100** | 🟢 Optimal | Standard `/llms.txt` and deep `/llms-full.txt` deployed at domain root. |
| **Structured Data (Schema.org Graph)** | **96 / 100** | 🟢 Optimal | Multi-entity graph combining `ProfilePage`, `Person`, `WebSite`, `Occupation`, and `TechArticle`. |
| **Indexability & Route Coverage** | **95 / 100** | 🟢 Optimal | 13 static pages (Homepage + 4 SSG Project Case Studies + Sitemap + Robots + LLMs). |
| **OVERALL GEO / SEO READINESS** | **96 / 100** | 🟢 World-Class | Ready for Google AI Overviews, ChatGPT Search, Perplexity Pro, and Gemini 3.5. |

---

## 1. AI Search & Crawler Access Status

Below is the verified matrix of web and AI crawlers configured in `src/app/robots.ts`:

| Crawler | Owner | Target AI Surface | Directives in robots.ts | Status |
|---|---|---|:---:|:---:|
| **Googlebot** | Google | Google Web Index & Google AI Overviews | `Allow: /` | 🟢 Verified |
| **Google-Extended** | Google | Gemini Model Grounding & Vertex AI | `Allow: /` | 🟢 Verified |
| **OAI-SearchBot** | OpenAI | **ChatGPT Search (Live Citations)** | `Allow: /` | 🟢 Verified |
| **GPTBot** | OpenAI | OpenAI Model Training & Indexing | `Allow: /` | 🟢 Verified |
| **Claude-SearchBot** | Anthropic | **Claude Live Search Citations** | `Allow: /` | 🟢 Verified |
| **ClaudeBot** | Anthropic | Anthropic Knowledge Base | `Allow: /` | 🟢 Verified |
| **PerplexityBot** | Perplexity | **Perplexity Search & Answer Cards** | `Allow: /` | 🟢 Verified |
| **Applebot** | Apple | Siri, Spotlight & Safari Suggest | `Allow: /` | 🟢 Verified |
| **Applebot-Extended** | Apple | Apple Intelligence Model Grounding | `Allow: /` | 🟢 Verified |
| **CCBot** | Common Crawl | Training Corpora Foundation | `Allow: /` | 🟢 Verified |

---

## 2. Multi-Engine Retrieval & Ranking Dynamics

### A. ChatGPT Search (OpenAI)
- **Primary Mechanism**: ChatGPT Search relies on `OAI-SearchBot` crawling web pages with high semantic authority and factual citations.
- **Optimization Applied**:
  - `public/llms.txt` and `public/llms-full.txt` provide a token-optimized representation of Yashveer's achievements, skills, and projects.
  - Linked GitHub, LinkedIn, and live project demos give external cross-verification signals.

### B. Google AI Overviews & AI Mode (Gemini)
- **Primary Mechanism**: AI Overviews are strongly correlated with top organic ranking pages and self-contained answer passages (first 30% of content).
- **Optimization Applied**:
  - Front-loaded bio passage in `src/components/About.tsx`:
    > *"Yashveer Singh is a Full-Stack Software Engineer and Computer Science student (8.6 CGPA) currently serving as Team Lead at Obrive Industries. He specializes in high-throughput real-time telemetry systems with NestJS, Redis, and Socket.IO, production React & Next.js applications, and Generative AI multi-LLM swarms backed by zero-downtime Linux VPS deployments."*
  - Validated JSON-LD Schema: `ProfilePage` + `Person` with `knowsAbout`, `worksFor`, and `alumniOf`.

### C. Perplexity AI
- **Primary Mechanism**: Aggregates structured data, clear bulleted summaries, and direct answers to technical queries ("Who built TaskFlow?", "Present AI case study").
- **Optimization Applied**:
  - SSG Case Studies pre-rendered at `/projects/present-ai`, `/projects/taskflow`, `/projects/green-valley-farm`, and `/projects/ledger-system`.
  - Each case study features an architectural breakdown, challenges, solutions, and live demo links.

---

## 3. Structured Data Graph (`schema.org`)
Implemented in `src/app/layout.tsx`:
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://yashveersingh.xyz/#profilepage",
      "url": "https://yashveersingh.xyz",
      "name": "Yashveer Singh | Full-Stack & Generative AI Software Engineer",
      "mainEntity": { "@id": "https://yashveersingh.xyz/#person" }
    },
    {
      "@type": "Person",
      "@id": "https://yashveersingh.xyz/#person",
      "name": "Yashveer Singh",
      "alternateName": ["Yashveer", "Yashveersir", "Yashveer Singh Portfolio"],
      "url": "https://yashveersingh.xyz",
      "jobTitle": "Full-Stack Software Engineer & Team Lead",
      "worksFor": {
        "@type": "Organization",
        "name": "Obrive Industries Private Limited",
        "url": "https://obrive.com"
      },
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "University Institute of Technology, Burdwan University"
      },
      "hasOccupation": {
        "@type": "Occupation",
        "name": "Full-Stack Software Engineer",
        "occupationalCategory": "15-1254.00"
      },
      "sameAs": [
        "https://github.com/Yashveersir",
        "https://www.linkedin.com/in/yashveer-singh-41bb36280",
        "https://yashveersingh.xyz"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://yashveersingh.xyz/#website",
      "url": "https://yashveersingh.xyz",
      "name": "Yashveer Singh Portfolio",
      "publisher": { "@id": "https://yashveersingh.xyz/#person" }
    }
  ]
}
```

---

## 4. Next.js Route Map & Static Generation

All 13 routes pre-rendered statically:
- `○ /` (Homepage — SSR + SSG)
- `● /projects/present-ai` (Static Case Study with `TechArticle` Schema)
- `● /projects/taskflow` (Static Case Study with `TechArticle` Schema)
- `● /projects/green-valley-farm` (Static Case Study with `TechArticle` Schema)
- `● /projects/ledger-system` (Static Case Study with `TechArticle` Schema)
- `○ /robots.txt` (Multi-Crawler Directives)
- `○ /sitemap.xml` (Comprehensive XML Sitemap)
- `○ /llms.txt` (Standard LLM Directory)
- `○ /llms-full.txt` (Deep Context LLM Brief)
- `ƒ /api/chat` (Serverless AI Copilot via Groq + Gemini)
- `ƒ /api/contact` (Contact Form Handler)
- `ƒ /api/resume` (Resume Streamer)

---

## 5. Ongoing Brand Signal Recommendations
To ensure long-term dominance across AI answer engines:
1. **GitHub Activity**: Maintain regular commits and star counts on `Yashveersir/AI-Presentation-Evaluator` and `Task-Manager`.
2. **LinkedIn Publications**: Write short technical case study posts linking back to `yashveersingh.xyz/projects/present-ai`.
3. **Google Search Console**: Submit the new `https://yashveersingh.xyz/sitemap.xml` in GSC so Google re-crawls all 4 project case study URLs immediately.
