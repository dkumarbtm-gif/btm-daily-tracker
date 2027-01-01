// Tracker data. The daily update adds a day to "days", moves finished items out of "next",
// and changes "updated". Status: done, progress, planned, waiting.
window.TRACKER = {
  "person": {"name":"Deepak Kumar","initials":"DK","role":"AI Sales Executive","company":"BTM Financial","since":"2026-11-05"},
  "updated": "2027-01-01 10:34",
  "projects": [
    {"id":"growth","name":"Growth Desk","about":"Sales app and team portal for finding and qualifying bank leads","status":"Live","started":"2026-11-05","link":"https://btm-growth-desk.vercel.app"},
    {"id":"outreach","name":"Client outreach","about":"Email waves to Anupam's client list and network, RBCC first","status":"In progress","started":"2026-12-08","link":""},
    {"id":"email","name":"Email Studio","about":"HTML email and greetings tool with festival templates and video","status":"Live","started":"2026-11-18","link":"https://btm-growth-desk.vercel.app/greetings"},
    {"id":"poc","name":"Staffing POC","about":"Offshore recruitment and staffing proof of concept, researched for Anupam","status":"In progress","started":"2026-11-16","link":""},
    {"id":"website","name":"BTM Website","about":"Redesign of the BTM Financial website","status":"Live","started":"2026-11-18","link":"https://btm-financial-website.vercel.app"},
    {"id":"outsourcing","name":"Outsourcing site","about":"Redesign of the BTM Outsourcing website, same content","status":"Live","started":"2026-11-21","link":"https://btm-outsourcing-website.vercel.app"},
    {"id":"linkedin","name":"LinkedIn Studio","about":"LinkedIn content for BTM, BTM Outsourcing, Anupam and Deepak, with team approval","status":"Live","started":"2026-12-07","link":"https://btm-linkedin-studio.vercel.app"},
    {"id":"hr","name":"HR system","about":"BTM Hire: hiring system with AI video interviews","status":"Built, not live","started":"2026-12-09","link":""},
    {"id":"films","name":"Films","about":"Explainer videos for Growth Desk, the HR system and LinkedIn Studio","status":"Done","started":"2026-12-03","link":""},
    {"id":"teamlog","name":"BTM Team Log","about":"Daily work log for the BTM team, with Microsoft sign-in and team dashboards","status":"Live","started":"2026-12-17","link":"https://dkumarbtm-gif.github.io/btm-team-log/"},
    {"id":"it","name":"IT setup","about":"Computer setup, tools and the move to the new Mac","status":"In progress","started":"2026-11-05","link":""}
  ],
  "next": [
    {"p":"outreach","t":"Client emails: the rest of the client list","s":"progress"},
    {"p":"website","t":"Website reviews with Nitin and Ashish, and feedback to the vendor","s":"progress"},
    {"p":"poc","t":"Finish the Staffing POC for Anupam (not delivered yet)","s":"progress"},
    {"p":"it","t":"Upload the Growth Desk and HR app folders from the old PC","s":"progress"},
    {"p":"hr","t":"Go live: Azure test site, real services and a security test","s":"planned"},
    {"p":"linkedin","t":"Approve and schedule January posts for BTM, BTM Outsourcing and Anupam","s":"progress"},
    {"p":"growth","t":"Send portal invites to Anupam, Nitin and Rajendra","s":"waiting","who":"Deepak's go-ahead"},
    {"p":"films","t":"Fix the full Growth Desk film (first-person lines and two wrong lines)","s":"planned"},
    {"p":"email","t":"Greetings page hosted on the BTM site","s":"waiting","who":"Prashant"},
    {"p":"growth","t":"Holiday video, once the asset file arrives","s":"waiting","who":"Asset file"},
    {"p":"it","t":"Make Academy and Email Studio run on the Mac","s":"planned"},
    {"p":"poc","t":"Call with Anupam and Saima on the US staffing trial, 29 Dec","s":"planned"}
  ],
  "days": [
    { "date": "2026-11-05", "items": [
      {"p":"it","t":"Set up Claude on the work PC, with plan and account switching","s":"done"},
      {"p":"growth","t":"Planned and started the Sales Desk: a local AI sales app that knows BTM, its ICPs and goals, covering research, signals, lead qualifying, outreach and an auto-saved lead log","s":"done"},
      {"p":"growth","t":"Added notes and comments to the sales onboarding tutor","s":"done"},
      {"p":"growth","t":"Added a Marketing tab: greeting cards, animated greetings, holiday video and HTML email greetings, with preview and download","s":"done"},
      {"p":"growth","t":"Designed Thanksgiving, Christmas and New Year cards from reference designs","s":"done"}
    ]},
    { "date": "2026-11-06", "items": [
      {"p":"growth","t":"Found 10 decision-makers at Kearny Bank using free sources first; set the rule to ask before spending Apollo credits","s":"done"},
      {"p":"growth","t":"Lead profiles with LinkedIn links, priority by BTM service fit, a side-panel profile and an update option","s":"done"},
      {"p":"growth","t":"Added Pharma and Retail desks with their own research, strategy and outreach, kept apart from Finance","s":"done"},
      {"p":"growth","t":"Connected Apollo to enrich verified contacts into the lead list; added a pipeline dashboard","s":"done"},
      {"p":"growth","t":"Enriched the first contacts and drafted outreach emails, each one approved","s":"done"},
      {"p":"growth","t":"Started connecting Outlook (finished 9 Nov)","s":"done"}
    ]},
    { "date": "2026-11-09", "items": [
      {"p":"growth","t":"Outlook connected; checked replies","s":"done"}
    ]},
    { "date": "2026-11-11", "items": [
      {"p":"growth","t":"Custom ICPs, plus a new segment for any company that needs BTM's tech skills or staff augmentation","s":"done"},
      {"p":"growth","t":"Defined BTM's ICPs for different niches","s":"done"}
    ]},
    { "date": "2026-11-12", "items": [
      {"p":"growth","t":"LinkedIn tab to find people at signal accounts and new companies, with results saved (searching by hand, no scraping)","s":"done"},
      {"p":"growth","t":"A separate test copy of the desk for the Cadence Design Systems key-contacts strategy","s":"done"},
      {"p":"growth","t":"Loaded the Eastern US Regional Banks list (51 banks) and added an AI sales director that oversees the work and suggests tasks","s":"done"}
    ]},
    { "date": "2026-11-13", "items": [
      {"p":"growth","t":"Set the banking goal: find a few quality leads, and Anupam makes the intros","s":"done"},
      {"p":"growth","t":"Compared Nitin's bank priorities with the desk's; stopped re-enriching contacts that already have data","s":"done"},
      {"p":"growth","t":"Added the US Regional Banks ICP and put 50 banks into Key contacts, Nitin's Tier 1 first","s":"done"}
    ]},
    { "date": "2026-11-14", "items": [
      {"p":"growth","t":"Found and ranked the key people at the top 5 accounts (about 100 Apollo credits, approved)","s":"done"},
      {"p":"growth","t":"Started the team portal: BTM-email-only sign-in, admin, access requests and a branded welcome email; deployed to Vercel","s":"done"}
    ]},
    { "date": "2026-11-15", "items": [
      {"p":"growth","t":"Team portal live at btm-growth-desk.vercel.app, with Deepak as admin and Outlook connected","s":"done"},
      {"p":"growth","t":"Publish-pipeline button, view-only full app for the team, and Apollo inside the app","s":"done"},
      {"p":"growth","t":"Front desk for Anupam: only qualified banks with reasons, priority levels, and pipeline status and remarks he can update","s":"done"},
      {"p":"growth","t":"ICP page in the desk and portal; team invites prepared and held","s":"done"},
      {"p":"growth","t":"Corrected the pipeline: no discovery call or pilot yet","s":"done"}
    ]},
    { "date": "2026-11-16", "items": [
      {"p":"growth","t":"Guided tours, a How it works page with tech stack and mind map, and ICP chips in lead search","s":"done"},
      {"p":"poc","t":"Started the offshore recruitment and staffing POC research for Anupam, with a tracker","s":"done"},
      {"p":"website","t":"Audited the current BTM site, listed key points, made a sample homepage and an audit PDF","s":"done"}
    ]},
    { "date": "2026-11-17", "items": [
      {"p":"poc","t":"Slides version, a case study for each job-portal website and where BTM sits, research matched to Anupam's brief, and a plain-English summary","s":"done"},
      {"p":"growth","t":"Planned how to use the expiring Apollo credits (approved)","s":"done"}
    ]},
    { "date": "2026-11-18", "items": [
      {"p":"growth","t":"Bank review tab to check banks one by one before they join the main list; used the remaining Apollo credits","s":"done"},
      {"p":"email","t":"Built the HTML email tool with templates, festival designs, images and video; test email worked","s":"done"},
      {"p":"website","t":"Started the BTM Financial website redesign: Home, About and Services in light mode","s":"done"},
      {"p":"website","t":"Started reviewing the BTM Financial and BTM Outsourcing websites with Nitin and Ashish","s":"progress"},
      {"p":"website","t":"Started reviewing templates and sharing feedback with the vendor","s":"progress"}
    ]},
    { "date": "2026-11-19", "items": [
      {"p":"website","t":"Hero animations; Leadership, Contact and Projects pages; the remaining pages; green theme; light and dark switch","s":"done"}
    ]},
    { "date": "2026-11-20", "items": [
      {"p":"website","t":"Put on GitHub and deployed to Vercel; animated Financial domains, brand-size headlines, photos, new Our strategy section and footer (12 updates)","s":"done"},
      {"p":"email","t":"Holiday email with the Reindeer video, preview, test email and Outlook sending; added to the Growth Desk Email section","s":"done"}
    ]},
    { "date": "2026-11-21", "items": [
      {"p":"email","t":"Greetings page that plays the holiday video; three email designs with the BTM logo","s":"done"},
      {"p":"email","t":"Sent test season's-greetings emails to Anupam, Raj, Ashis and Nitin, with instructions; each person sends from their own email","s":"done"},
      {"p":"outsourcing","t":"Started the BTM Outsourcing redesign, keeping the content exactly the same","s":"done"}
    ]},
    { "date": "2026-11-23", "items": [
      {"p":"outsourcing","t":"Live on Vercel; content check 21 of 21 pages; steady buttons; one-screen sections; case studies redesigned (7 updates)","s":"done"}
    ]},
    { "date": "2026-11-24", "items": [
      {"p":"outsourcing","t":"Blue light and dark themes plus the classic one, a video hero, and a fourth Ocean theme with business footage (5 updates)","s":"done"},
      {"p":"email","t":"Emails work on phones; new greeting card design","s":"done"}
    ]},
    { "date": "2026-11-25", "items": [
      {"p":"email","t":"Put the email tool online; removed the office addresses from the greetings page and festival emails","s":"done"},
      {"p":"email","t":"Asked Prashant to host the greetings page with the video","s":"waiting"},
      {"p":"growth","t":"Reduced Apollo from 2 seats to 1 and told Anupam and Raj","s":"done"}
    ]},
    { "date": "2026-12-03", "items": [
      {"p":"films","t":"BTM AI Platform explainer on how the AI agents work together: script, slides, voice-over, real screens and music, plus a short version","s":"done"}
    ]},
    { "date": "2026-12-04", "items": [
      {"p":"films","t":"Three Growth Desk films uploaded to YouTube (unlisted) with thumbnails, descriptions and timestamps","s":"done"},
      {"p":"website","t":"New animations, calmer scrolling and colour fixes","s":"done"}
    ]},
    { "date": "2026-12-05", "items": [
      {"p":"website","t":"Competitor design study, then a section-by-section upgrade in a matte, high-contrast style","s":"done"}
    ]},
    { "date": "2026-12-07", "items": [
      {"p":"it","t":"New rule: every design starts from a Pinterest reference","s":"done"},
      {"p":"outsourcing","t":"Home page sections rebuilt from Pinterest references","s":"done"},
      {"p":"website","t":"Matte black, white and green redesign; new desks section; glazed footer; new page heroes","s":"done"},
      {"p":"linkedin","t":"Started LinkedIn Studio, making posts and carousels from Pinterest references","s":"done"}
    ]},
    { "date": "2026-12-08", "items": [
      {"p":"linkedin","t":"Pinterest design library for BTM, Anupam and Deepak (posts, carousels, PDFs, polls, newsletters, videos, banners, posters); like and dislike approval; Anupam's 2-week content","s":"done"},
      {"p":"outreach","t":"Split Anupam's client list into waves (RBCC from Mon 14 Dec, the rest from Wed 16 Dec); found missing emails through Apollo, each step approved; sent Raj the numbers","s":"done"},
      {"p":"website","t":"Menu hover content, calmer buttons, better case studies, livelier backgrounds","s":"done"}
    ]},
    { "date": "2026-12-09", "items": [
      {"p":"hr","t":"Started BTM Hire: research, product plan, design and build plan; built parts 1 to 4 (design system, job requests with approvals and AI job descriptions, careers site, applications and CV reading)","s":"done"},
      {"p":"linkedin","t":"Only approved posts appear on pages; scheduling queue; Microsoft sign-in for BTM members with an animated login page","s":"done"}
    ]},
    { "date": "2026-12-10", "items": [
      {"p":"hr","t":"Parts 5 to 7: candidate pipeline with AI match score, email templates and Teams notifications, AI interview invites; invite-only sign-in with Deepak and Savita as admins","s":"done"},
      {"p":"linkedin","t":"Team admin online, January posts, extra accounts, automatic upload, and a guide video on YouTube shown as a welcome pop-up","s":"done"},
      {"p":"website","t":"Faster loading and new background animations","s":"done"}
    ]},
    { "date": "2026-12-11", "items": [
      {"p":"hr","t":"Parts 8 and 9: live AI voice interviewer and live coding test","s":"done"},
      {"p":"linkedin","t":"Invite emails; anyone can approve and it shows who did; Anupam's January posts designed in a vibrant green theme; BTM Outsourcing posts rebuilt in green","s":"done"},
      {"p":"outreach","t":"Scheduled sending with an Outbox, daily limit, random delay and resend; sending from cs@; started sending 78 emails, 5 to 7 minutes apart","s":"done"},
      {"p":"website","t":"More video animations, and matte black animations from Pinterest pins","s":"done"}
    ]},
    { "date": "2026-12-12", "items": [
      {"p":"hr","t":"Parts 10 to 15: cheating checks and human review, interview reports, human interviews and scorecards, offer letters with e-signing, dashboards and privacy, automations and weekly digest","s":"done"},
      {"p":"outreach","t":"Sending window extended to 8 pm","s":"done"}
    ]},
    { "date": "2026-12-13", "items": [
      {"p":"hr","t":"Part 16 security review and Azure setup; go-live checklist; HR's own job descriptions; Microsoft sign-in; glass sign-in page; candidate search (part 17); AI interview recording and board (part 18)","s":"done"},
      {"p":"website","t":"Careers page with all job roles, an apply form and an automatic email to candidates","s":"done"}
    ]},
    { "date": "2026-12-14", "items": [
      {"p":"hr","t":"Two explainer films from the real app; a live video interview room with the camera required; an interviewer agent that asks its own questions","s":"done"},
      {"p":"website","t":"More premium buttons and project animations","s":"done"},
      {"p":"it","t":"Archived all work and Claude memory from the old PC to Google Drive","s":"done"}
    ]},
    { "date": "2026-12-15", "items": [
      {"p":"it","t":"New Mac: restored all projects and Claude memory from Google Drive and organised them","s":"done"}
    ]},
    { "date": "2026-12-16", "items": [
      {"p":"outreach","t":"Sending emails to clients","s":"progress"},
      {"p":"growth","t":"Reviewed Apollo setup and email sequences","s":"done"},
      {"p":"it","t":"Set BTM projects up on the new Mac","s":"done"},
      {"p":"it","t":"Set up this daily work tracker for the team","s":"done"},
      {"p":"email","t":"Email Studio on the Mac, with set sending times","s":"progress"}
    ]},
    { "date": "2026-12-17", "items": [
      {"p":"outreach","t":"Sending emails to clients","s":"progress"},
      {"p":"growth","t":"Set up the full Sales Desk on the Mac","s":"done"},
      {"p":"growth","t":"Reviewed Apollo plan and credit usage","s":"done"},
      {"p":"website","t":"Reviewed the BTM Financial website","s":"done"},
      {"p":"it","t":"Moved more project files to the Mac; tracker now updates nightly","s":"done"},
      {"p":"teamlog","t":"Started the BTM Team Log for the team's daily tasks","s":"done"},
      {"p":"growth","t":"Researched The Mangione Group ahead of a call","s":"done"}
    ]},
    { "date": "2026-12-18", "items": [
      {"p":"teamlog","t":"Team Log live with Microsoft sign-in, teams and dashboards","s":"done"},
      {"p":"teamlog","t":"Team Log guide video on YouTube, shown after sign-in","s":"done"},
      {"p":"linkedin","t":"Reviewed a LinkedIn post on digital transformation","s":"done"},
      {"p":"growth","t":"Drafted an update on putting the Sales Desk online","s":"progress"},
      {"p":"it","t":"Moved more Sales Desk files from the old PC","s":"progress"},
      {"p":"hr","t":"Ran the HR system on the new Mac","s":"done"}
    ]},
    { "date": "2026-12-19", "items": [
      {"p":"outreach","t":"Sending emails to clients","s":"progress"},
      {"p":"outreach","t":"Client email report: sent, bounced and replies, for Raj","s":"done"}
    ]},
    { "date": "2026-12-20", "items": [
      {"p":"outreach","t":"Drafted the client email report for Raj, Anupam in copy","s":"done"},
      {"p":"growth","t":"Apollo licence update for Anupam","s":"done"},
      {"p":"it","t":"Moved more Sales Desk files from the old PC","s":"progress"},
      {"p":"growth","t":"Checked the Sales Desk back desk on the Mac","s":"done"},
      {"p":"email","t":"Christmas greeting card for BTM employees","s":"progress"},
      {"p":"growth","t":"Researched Santander Bank","s":"done"}
    ]},
    { "date": "2026-12-21", "items": [
      {"p":"website","t":"New images for the BTM Financial website, from Pinterest references","s":"progress"},
      {"p":"growth","t":"Prospect research on LinkedIn: OceanFirst and Bank of New Hampshire","s":"done"},
      {"p":"growth","t":"Researched competitor Acuity Analytics","s":"done"},
      {"p":"growth","t":"Desktop app icon for the Sales Desk","s":"done"},
      {"p":"outreach","t":"Reviewed the holiday greetings email report","s":"done"}
    ]},
    { "date": "2026-12-22", "items": [
      {"p":"website","t":"New images for the BTM Financial About page","s":"progress"},
      {"p":"outreach","t":"Client emails from the Growth Desk and CS mailbox","s":"progress"}
    ]},
    { "date": "2026-12-23", "items": [
      {"p":"website","t":"New photos live on the BTM Financial website redesign","s":"done"},
      {"p":"outreach","t":"Updated the client email list and drafted the update for Raj","s":"done"},
      {"p":"growth","t":"Researched Santander Bank contacts and drafted a brief for Anupam","s":"done"},
      {"p":"website","t":"Reviewed the vendor's BTM Financial website","s":"done"}
    ]},
    { "date": "2026-12-24", "items": [
      {"p":"growth","t":"Sent Anupam the Santander Bank brief and set up a call","s":"done"},
      {"p":"hr","t":"Got the HR system ready for go-live","s":"done"},
      {"p":"growth","t":"Easier-to-use Sales Desk design, ready to review","s":"progress"},
      {"p":"growth","t":"Daily backup for the Sales Desk","s":"done"},
      {"p":"teamlog","t":"Task overview by department for the Team Log","s":"progress"},
      {"p":"hr","t":"Resume search and candidate matching from job portals","s":"progress"},
      {"p":"growth","t":"Call with Anupam and Saima on Santander Bank","s":"done"}
    ]},
    { "date": "2026-12-25", "items": [
      {"p":"poc","t":"Updated the Staffing POC slides with a new January plan","s":"done"},
      {"p":"poc","t":"Shortlisted 20 staffing firms and drafted messages for the POC","s":"done"}
    ]},
    { "date": "2026-12-26", "items": [
      {"p":"teamlog","t":"Task overview and department summaries live in the Team Log","s":"done"},
      {"p":"poc","t":"Updated the Staffing POC slides: ask staffing firms first","s":"done"}
    ]},
    { "date": "2026-12-28", "items": [
      {"p":"poc","t":"Updated the Staffing POC report and made a video for Anupam","s":"done"},
      {"p":"poc","t":"Found contact emails for the POC staffing firms","s":"done"},
      {"p":"poc","t":"Built a job and CV matching demo for Anupam","s":"done"},
      {"p":"website","t":"Tablet photo fix live on the BTM Financial website redesign","s":"done"}
    ]},
    { "date": "2026-12-29", "items": [
      {"p":"poc","t":"Built a working job portal prototype to show Anupam","s":"done"},
      {"p":"poc","t":"Researched job sites and staffing agencies for the POC","s":"done"},
      {"p":"poc","t":"Updated the Staffing POC slides, report and video for Anupam","s":"done"},
      {"p":"outreach","t":"Planned a LinkedIn outreach app for BTM","s":"done"}
    ]},
    { "date": "2026-12-30", "items": [
      {"p":"outreach","t":"Built the BTM Outreach app for LinkedIn conversations","s":"done"},
      {"p":"growth","t":"Added Anupam's LinkedIn network and a 3D map to the Sales Desk","s":"done"},
      {"p":"hr","t":"Testing the HR system and its AI interview costs","s":"progress"},
      {"p":"hr","t":"New dashboard and email designs, and candidate records, for the HR system","s":"done"},
      {"p":"hr","t":"Compared the HR system with JusRecruit and added missing features","s":"done"}
    ]},
    { "date": "2026-12-31", "items": [
      {"p":"hr","t":"Live voice conversations for the HR system AI interviews","s":"progress"},
      {"p":"hr","t":"Staffing agency pages for the HR system","s":"progress"}
    ]}
  ]
};
