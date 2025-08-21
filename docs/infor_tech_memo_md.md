# INFOR Financial Tech Memo
**Working Draft - August 12, 2025**

INFOR Financial is actively exploring tech solutions designed to streamline internal processes and enhance operational efficiency across our day-to-day workflows as M&A advisors. We are also in the process of analyzing tools to better identify and access potential clients and to execute on mandates for those clients. Our goal is to implement tools that not only reduce time spent on repetitive tasks but that also optimize the accuracy and consistency of our deliverables. 

Outlined below is INFOR's current tech stack, along with a list of tools we are actively onboarding / exploring further.

Additionally, we have provided a detailed outline of the standard transaction timeline typically followed in the execution of a sell-side M&A mandate for a privately held Canadian company. This outline is intended to serve as a reference framework, highlighting the key phases, milestones, and deliverables that generally occur over the course of such a process.

## Standard M&A Transaction Timeline

**Transaction Type:** Sell-side M&A mandate for privately held Canadian company  
**Duration:** 6 months (24 weeks)  
***CIM = Confidential Information Memorandum (detailed company presentation)**

| Activity | Phase | M1 | M2 | M3 | M4 | M5 | M6 |
|----------|-------|:--:|:--:|:--:|:--:|:--:|:--:|
|          |       | 1-4 | 5-8 | 9-12 | 13-16 | 17-20 | 21-24 |
| **Review Business Plan and Develop Standalone Financial Model** | Prep | ████████ | | | | | |
| **Prepare Marketing Materials / CIM** | Prep | ████████ | | | | | |
| **Populate Data Room** | Prep | | ████ | ████████ | | | |
| **Conduct Outreach, Initial Banker Calls and Execute NDAs** | Marketing | | | ████████ | | | |
| **Distribute CIM and Phase 1 Process Letter** | Marketing | | | ████████ | | | |
| **Initial Due Diligence and Management Meetings** | DD | | | | ████████ | | |
| **Expression of Interest Submission Date** | Milestone | | | | ⚫ | | |
| **Select Phase 2 Buyers and Open Data Room** | Selection | | | | | ████████ | |
| **Site Visits, Detailed Due Diligence and Management Meetings** | DD | | | | | ████████ | ████████ |
| **Final Letters of Intent Submitted** | Milestone | | | | | | ⚫ |
| **Selection of Final Party** | Milestone | | | | | | ⚫ |
| **Confirmatory Due Diligence** | DD | | | | | | ████ |
| **Draft and Negotiate Definitive Agreement** | Legal | | | | | | ████ |
| **Execute Definitive Agreement and Close Transaction** | Closing | | | | | | → |

**Legend:** ████ = Activity Period | ⚫ = Milestone | → = Continues beyond timeline

---

## Current Tech Stack

### Data Providers

**[Bloomberg](https://www.bloomberg.com/professional/products/bloomberg-terminal/)**  
Primarily used for commodities/FX estimates, league tables, economic data, equity ownership details and other general market data. We maintain a single terminal; data is retrieved, hardcoded, and distributed to relevant team members as required. Serves as the final source of truth for anything related to markets and market data.

**[Capital IQ Pro](https://www.spglobal.com/market-intelligence/en/solutions/products/sp-capital-iq-pro)**  
Core data provider for all team members, used for financial information, equity research, and transaction screening. Both the Excel add-in and web platform are actively utilized.

**[Pitchbook](https://pitchbook.com/) & [Crunchbase](https://www.crunchbase.com/)**  
Used for headcount estimates, historical funding data, and private company information.

**[Merger Market](https://www.mergermarket.com/deals/search)**  
Used for precedent transaction screening.

**[SEDAR](https://www.sedarplus.ca/home/) & [EDGAR](https://www.sec.gov/search-filings)**  
Sources for public company filings.

**[SEDI](https://www.sedi.ca/sedi/SVTIIBIviewResults?locale=en_CA)**  
Used to identify insider ownership information for Canadian public companies.

**[Bloomberg News](https://www.bloomberg.com/canada) / [WSJ](https://www.wsj.com/business) / [Globe & Mail](https://www.theglobeandmail.com/business/)**  
Primary market news sources for general and sector-specific updates.

**[Apollo.io](https://www.apollo.io/) & [Hunter.io](https://hunter.io/)**  
Used to source management emails for outreach.

**[FP Advisor](https://fpadvisor.financialpost.com/)**  
Used to tracked ongoing and historical equity financings.

**[IBISWorld](https://www.ibisworld.com/)**  
Industry research reports (accessed via interns' school accounts).

**[Gartner](https://www.gartner.ca/en) & [Forrester](https://www.forrester.com/bold/)**  
Used for industry research and "Magic Quadrant" reports.

### PowerPoint & Excel

**[Macabacus](https://macabacus.com/)**  
Provides Excel–PowerPoint integration for charts and graphics, plus enhanced Excel functionality (trace dependents, auto-color, currency cycling, customizable key binds, etc.).

**[Bloomberg](https://www.bloomberg.com/professional/support/customer-support/software-updates/) & [Capital IQ Add Ins](https://www.spglobal.com/market-intelligence/en/solutions/products/resources/sp-capital-iq-pro-office)**  
Pulls live data from providers directly into Excel.

### Data Rooms

**[SYSCOMM](https://www.syscomm.ca/)**  
The sole internal document storage system utilized by INFOR, hosted on a secure server located in Mississauga. It is not connected to any external enterprise cloud storage providers. Also serves as the IT support channel for INFOR.

**[FIRMEX](https://www.firmex.com/)**  
Primary provider for secure data room hosting.

**[Dropbox](https://www.dropbox.com/)**  
Used for data rooms in select mining-related transactions.

### General

**[ChatGPT Team](https://chatgpt.com/)**  
Multi-purpose AI for research, language refinement, precedents/comps screening, industry deep-dives, due diligence, and drafting. Exploring use of connectors and agents.

**[Robin AI](https://robinai.com/)**  
Used for reviewing legal letters INFOR produces and receives.

**[Microsoft Teams](https://www.microsoft.com/en-us/microsoft-teams/group-chat-software) & [Zoom](https://www.zoom.com/)**  
Teams as primary virtual meeting platform; Zoom used for external participants less familiar with Teams.

**[Outlook](https://outlook.live.com/mail/0/)**  
Sole platform for email and calendar management across INFOR.

**[WhatsApp](https://www.whatsapp.com/)**  
Messaging app used for internal purposes only.

---

## Ongoing Tech Integration

**[UpSlide](https://upslide.net/)**  
Being evaluated as a potential replacement for Macabacus due to its more robust auto-formatting capabilities and improved Excel–PowerPoint linking. Currently on a free demo; early feedback is positive.

**[Granola.ai](https://www.granola.ai/)**  
Some team members currently use the free version as an AI notetaker. Selected for broader adoption due to its ability to operate without appearing as a "bot" in meetings. Main integration challenge is linking with Outlook calendars, as it only supports Google Calendar at present.

---

## Potential Tools We Are Exploring

### Presentation & Automation Tools

**[Plus.ai](https://plusai.com/)**  
Automated PowerPoint deck-building platform. Demo indicated limited applicability to current workflows, with key issues including insufficient formatting customization and lack of Excel integration. Current use cases (deck wireframing, idea generation) are already covered by existing tools.

**[Gamma](https://gamma.app/)**  
Automated deck-building platform with similar limitations to Plus.ai, and no PowerPoint add-in.

**[Think-Cell](https://www.think-cell.com/en)**  
PowerPoint-only charting and formatting solution (no Excel integration). Demo feedback was that it offered less functionality than Macabacus or UpSlide.

### Excel & Data Analysis Tools

**[Shortcut.ai](https://www.tryshortcut.ai/)**  
Most capable AI tool for Excel observed to date, with potential for barebones model creation, data digestion/formatting, and automation of cap tables and ownership analyses (with additional human verification). Main drawback is cost: **US$500/seat/month**.

**[Endex.ai](https://endex.ai/)**  
Similar to Shortcut.ai but also integrates with CapIQ, FactSet and SEC filings. Pricing information is not publicly available, and we are in the process of getting a demo.

### Comprehensive AI Platforms

**[Hebbia](https://www.hebbia.com/)**  
Finance-focused data platform that rapidly ingests, structures, and queries large volumes of unstructured deal documents, producing fully cited, queryable outputs. Additional screening and deck-building features are secondary. Main drawback is cost: **US$10,000/seat/year**.

**[Rogo.ai](https://rogo.ai/)**  
Finance-specific generative AI platform for secure automation of company profiling, earnings call analysis, benchmarking, deck drafting, and research. Integrates with PitchBook and Quartr. Main drawback is cost: **US$20,000/year for the firm**.

### Development & Custom Solutions

**[Cursor](https://cursor.com/dashboard)**  
AI coding tool using natural language. It was used to create an automated morning newsletter; however, we ran into issues with screening the articles. We plan on keeping an eye on this for any easy applications we can make in-house.

**[SmartSheets](https://www.smartsheet.com/)**  
Evaluated as a potential live-updating IRL tracker with integrated file sharing. Primary drawback was a steeper learning curve, limiting adoption for less tech-savvy clients.

### Legal & Due Diligence Tools

**[Tower AI](https://www.withtower.com/)**  
AI-powered legal due diligence platform, positioned as a potential alternative to Robin AI.

**[Sterling VDR](https://www.sterlingvdr.com/)**  
Firmex alternative with a stronger focus on fintech and M&A transactions.

### Alternative AI Platforms

**[Claude Finance](https://www.anthropic.com/news/claude-for-financial-services)**  
ChatGPT alternative that can connect to Cap IQ, Pitchbook and Dropbox.

**[Perplexity](https://www.perplexity.ai/finance)**  
ChatGPT alternative that can connect to FactSet and CrunchBase.

### Market Intelligence & Screening Tools

**[AlphaSense](https://www.alpha-sense.com/)**  
AI-powered market intelligence platform leveraging earnings call transcripts, limited equity research, and public filings.

**[Inven](https://www.inven.ai/)**  
AI-driven screening tool for potential buyers and targets; limited applicability for comps/precedents. Additional demos under consideration.

**[Grata](https://grata.com/)**  
Similar to Inven; AI-driven buyer/target screening with comps/precedent capabilities. Demo feedback was underwhelming and found that there was incremental value over PitchBook or ChatGPT.

**[Analyst3](https://analyst3.ai/)**  
Automated lead generation, outreach, and follow-up, including drafting client emails and managing meeting requests.