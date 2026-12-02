/* ===== Site content: edit here ===== */
const GH = 'https://github.com/Vishnushanmugam/'

/* "What I test" — `obj` is the drawing the background zooms into */
window.DOMAINS = [
	{ obj: 'browser', title: 'Manual & E2E Testing', text: 'End-to-end testing of live web apps across the full order lifecycle: test plans, 3,000+ test cases, cross-portal data checks, payment flows (checkout, VAT, payouts) and clear, reproducible bug reports.', chips: ['Functional', 'E2E', 'UI', 'Integration', 'Regression', 'Smoke', 'Sanity', 'Exploratory'] },
	{ obj: 'phone', title: 'Mobile & Localization', text: 'Cross-platform checks on Android and iOS, plus localization testing in English, German and Italian, so every release works on every screen and in every language.', chips: ['Android', 'iOS', 'Responsive', 'Localization', 'EN · DE · IT'] },
	{ obj: 'api', title: 'API Testing', text: 'Testing REST APIs for correct requests, responses and status codes, and checking that no sensitive data leaks out.', chips: ['Postman', 'REST APIs', 'Status codes', 'JSON validation', 'MySQL'] },
	{ obj: 'bug', title: 'Security & Bug Hunting', text: 'Finding high-risk defects before users do: 5+ per sprint, including data exposed in API responses and unsafe file uploads in live production.', chips: ['OWASP basics', 'Exploratory', 'Defect life cycle', 'Root-cause analysis'] },
	{ obj: 'terminal', title: 'Test Automation', text: 'UI automation that runs in CI, from Playwright and Selenium scripts to full Katalon Studio projects with reports for every run.', chips: ['Playwright', 'Selenium', 'Katalon Studio', 'Robot Framework', 'Jenkins', 'GitHub Actions'] },
	{ obj: 'ai', title: 'AI & LLM Testing', text: 'Testing AI assistants such as Navi for accurate answers, hallucinations, agreeing with wrong user claims, and out-of-scope requests. I also use AI agents and Gen AI to design tests and prepare test data, cutting test-design time by up to 50%.', chips: ['Response validation', 'Hallucination testing', 'Prompt-based testing', 'AI agents', 'ChatGPT', 'Gemini', 'Claude'] },
]

/* Project carousel */
window.PROJECTS = [
	{
		art: 'shop', title: 'ShipFarmy', cat: 'Testing at DeutNet', role: 'QA owner',
		short: 'End-to-end QA for a B2B fresh-produce e-commerce platform with Ops, Client and Farmer portals and the Navi AI assistant, covering farmer onboarding through order approval, shipment and delivery.',
		points: [
			'Run functional, smoke, sanity, regression, UI, API and E2E testing across the full order lifecycle.',
			'Validate cross-portal data sync: delivery schedules, client delivery windows, co-shipping, courier setup and order/shipment counts.',
			'Verify payment flows: checkout, VAT on orders and farmer payout eligibility.',
			'Test the Navi AI assistant (LLM) for accuracy against platform data, hallucinations, agreeing with wrong user claims, out-of-scope requests and configuration-based online lookup.',
			'Localization testing in English, German and Italian; QA tasks and defects tracked in GitHub Projects.',
		],
		stack: ['E2E', 'API', 'LLM testing', 'Localization', 'GitHub Projects'],
		links: [],
	},
	{
		art: 'web', title: 'digri.ai', cat: 'Shipped at Sentionix', role: 'QA owner',
		short: 'End-to-end QA for a live production web app across manual, API, exploratory and cross-browser testing. 3000+ test cases, 5+ high-risk defects caught every sprint.',
		points: ['Wrote comprehensive test plans and 3000+ test cases.', 'Found 5+ high-risk defects per sprint, including sensitive data in API responses and unsafe file uploads.', 'Supported release sign-off, contributing to a 30% improvement in release confidence.', 'Used Gen AI to turn Jira tickets and PRDs into test cases, saving up to 50% of test-design time.'],
		stack: ['Jira', 'Postman', 'Excel', 'Gen AI'],
		links: [{ text: 'Visit', url: 'https://app.digri.ai' }],
	},
	{
		art: 'terminal', title: 'Playwright suite', cat: 'Automation & side builds', role: 'Creator',
		short: 'End-to-end UI tests in Playwright and JavaScript, with shared config and a GitHub Actions workflow that runs the suite on every push.',
		points: ['Tests organised in a tests/ folder with a shared playwright.config.js.', 'Runs automatically on GitHub Actions for every push.', 'Where I practise locators, assertions, fixtures and reports.'],
		stack: ['Playwright', 'JavaScript', 'Node.js', 'GitHub Actions'],
		links: [{ text: 'Code', url: GH + 'Playwright' }],
	},
	{
		art: 'health', title: 'CURA & Amazon automation', cat: 'Internship · SmartInternz', role: 'Automation intern',
		short: 'Katalon Studio test automation for the CURA Healthcare Service and Amazon websites, with CI/CD through Jenkins. Finished in one month.',
		points: ['Test cases, suites and collections built on an object repository.', 'Custom keywords and listeners, with a report and screenshots for every run.', 'Cross-browser and command-line runs through a Jenkins pipeline.'],
		stack: ['Katalon Studio', 'Groovy', 'Jenkins', 'Git'],
		links: [{ text: 'Code', url: GH + 'Testing_project_CURA-HEALTHCARE' }],
	},
	{
		art: 'ai', title: 'AI in Manual Testing', cat: 'Automation & side builds', role: 'Creator',
		short: 'A web guide to using Gen AI in manual testing, from generating test cases to writing bug reports, with practical prompts and a working QA flow.',
		points: ['Practical prompts and a workflow for everyday QA.', 'Single-page guide hosted on GitHub Pages; the source is on GitHub.'],
		stack: ['HTML', 'CSS', 'Gen AI', 'Prompt engineering'],
		links: [{ text: 'Visit', url: 'https://vishnushanmugam.github.io/AI-Using-Testing/' }, { text: 'Code', url: GH + 'AI-Using-Testing' }],
	},
	{
		art: 'bot', title: 'QA Job Search Bot', cat: 'Automation & side builds', role: 'Creator',
		short: 'A Python + Playwright bot that collects QA job listings from LinkedIn, Naukri and Indeed, saves them to Excel and emails an HTML digest.',
		points: ['Search keywords set in a .env file.', 'Exports results to Excel with pandas and openpyxl.', 'Sends an HTML summary through Gmail.'],
		stack: ['Python', 'Playwright', 'pandas', 'openpyxl'],
		links: [{ text: 'Code', url: GH + 'Job_Searcher' }],
	},
	{
		art: 'folder', title: 'File Management Automation', cat: 'College · CMS', role: 'Creator',
		short: 'A Python script that sorts files into folders by type (images, audio, video, documents, archives, code and design files), with error handling and a message when it finishes.',
		points: ['Removes the need to sort files by hand.', 'Built-in error handling, with a message when sorting is done.'],
		stack: ['Python', 'Git'],
		links: [{ text: 'Code', url: GH + 'File_Automation' }],
	},
]

/* Smaller items under the carousel */
window.MORE = [
	{ title: 'Selenium cart test', text: 'Python + Selenium WebDriver script that automates an Amazon add-to-cart flow.', links: [{ text: 'Code', url: GH + 'Selenium_Automation' }] },
	{ title: 'Community creation platform', text: 'College project: a platform for writing and publishing articles, tutorials and problem solutions.', links: [{ text: 'GitHub', url: 'https://github.com/Vishnushanmugam?tab=repositories' }] },
	{ title: 'SQL practice', text: 'MySQL queries for database-level test validation: joins, aggregations and data checks.', links: [{ text: 'Code', url: GH + 'SQL_PROJECTS' }] },
	{ title: 'JavaScript for automation', text: 'JavaScript fundamentals (promises, classes, loops) learned for Playwright work.', links: [{ text: 'Code', url: GH + 'Java_Script' }] },
]
