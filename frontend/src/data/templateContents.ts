export const templateContents: Record<string, string> = {
  "blank": "<h1>Untitled Document</h1><p>Start writing here...</p>",

  "freelance-contract": `
    <h1>Freelance Service Agreement</h1>
    <p>This Freelance Service Agreement ("Agreement") is entered into as of <strong>[Date]</strong>, by and between:</p>
    <h2>1. Parties</h2>
    <p><strong>Client:</strong> [Client Name], located at [Address]</p>
    <p><strong>Freelancer:</strong> [Freelancer Name], located at [Address]</p>
    <h2>2. Scope of Work</h2>
    <p>The Freelancer agrees to perform the following services:</p>
    <ul>
      <li>Deliverable 1: [Description]</li>
      <li>Deliverable 2: [Description]</li>
      <li>Deliverable 3: [Description]</li>
    </ul>
    <h2>3. Payment Terms</h2>
    <p>Total compensation: <strong>$[Amount]</strong></p>
    <p>Payment schedule: [50% upfront, 50% upon completion]</p>
    <h2>4. Timeline</h2>
    <p>Start date: [Date] &nbsp;|&nbsp; End date: [Date]</p>
    <h2>5. Intellectual Property</h2>
    <p>Upon full payment, all work product and intellectual property rights shall transfer to the Client.</p>
    <h2>6. Confidentiality</h2>
    <p>Both parties agree to keep all project-related information confidential.</p>
    <h2>7. Signatures</h2>
    <p>Client: _________________________ &nbsp; Date: _________</p>
    <p>Freelancer: _________________________ &nbsp; Date: _________</p>
  `,

  "monthly-invoice": `
    <h1>Invoice</h1>
    <p><strong>Invoice #:</strong> INV-001 &nbsp;|&nbsp; <strong>Date:</strong> [Date]</p>
    <h2>From</h2>
    <p>[Your Company Name]<br/>[Your Address]<br/>[Email] | [Phone]</p>
    <h2>Bill To</h2>
    <p>[Client Name]<br/>[Client Address]<br/>[Client Email]</p>
    <h2>Services</h2>
    <table>
      <tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
      <tr><td>Web Development</td><td>40 hrs</td><td>$100</td><td>$4,000</td></tr>
      <tr><td>UI/UX Design</td><td>20 hrs</td><td>$90</td><td>$1,800</td></tr>
      <tr><td>Project Management</td><td>10 hrs</td><td>$80</td><td>$800</td></tr>
    </table>
    <h2>Summary</h2>
    <p>Subtotal: <strong>$6,600</strong></p>
    <p>Tax (10%): <strong>$660</strong></p>
    <p><strong>Total Due: $7,260</strong></p>
    <h2>Payment Details</h2>
    <p>Bank: [Bank Name]<br/>Account: [Account Number]<br/>Due Date: [Date]</p>
  `,

  "offer-letter": `
    <h1>Employment Offer Letter</h1>
    <p>[Date]</p>
    <p>Dear <strong>[Candidate Name]</strong>,</p>
    <p>We are pleased to extend an offer of employment for the position of <strong>[Job Title]</strong> at <strong>[Company Name]</strong>.</p>
    <h2>Position Details</h2>
    <ul>
      <li><strong>Title:</strong> [Job Title]</li>
      <li><strong>Department:</strong> [Department]</li>
      <li><strong>Reports to:</strong> [Manager Name]</li>
      <li><strong>Start Date:</strong> [Date]</li>
      <li><strong>Location:</strong> [Office / Remote]</li>
    </ul>
    <h2>Compensation</h2>
    <p>Annual Salary: <strong>$[Amount]</strong>, paid [bi-weekly/monthly].</p>
    <h2>Benefits</h2>
    <ul>
      <li>Health, dental, and vision insurance</li>
      <li>401(k) with company match</li>
      <li>[X] days paid time off</li>
      <li>Professional development budget</li>
    </ul>
    <h2>Acceptance</h2>
    <p>Please sign below to accept this offer by <strong>[Deadline Date]</strong>.</p>
    <p>Signature: _________________________ &nbsp; Date: _________</p>
  `,

  "nda-agreement": `
    <h1>Non-Disclosure Agreement</h1>
    <p>This Non-Disclosure Agreement ("Agreement") is entered into as of <strong>[Date]</strong>.</p>
    <h2>Parties</h2>
    <p><strong>Disclosing Party:</strong> [Name]</p>
    <p><strong>Receiving Party:</strong> [Name]</p>
    <h2>1. Definition of Confidential Information</h2>
    <p>"Confidential Information" includes all data, materials, products, technology, specifications, manuals, business plans, software, and other information disclosed in writing, orally, or by any other means.</p>
    <h2>2. Obligations</h2>
    <p>The Receiving Party agrees to:</p>
    <ul>
      <li>Hold and maintain Confidential Information in strict confidence</li>
      <li>Not disclose to any third parties without prior written consent</li>
      <li>Use Confidential Information solely for the agreed purpose</li>
    </ul>
    <h2>3. Duration</h2>
    <p>This Agreement shall remain in effect for <strong>[X] years</strong> from the date of execution.</p>
    <h2>4. Signatures</h2>
    <p>Disclosing Party: _________________________ &nbsp; Date: _________</p>
    <p>Receiving Party: _________________________ &nbsp; Date: _________</p>
  `,

  "social-media-brief": `
    <h1>Social Media Campaign Brief</h1>
    <h2>Campaign Overview</h2>
    <p><strong>Campaign Name:</strong> [Name]</p>
    <p><strong>Objective:</strong> [Awareness / Engagement / Conversions]</p>
    <p><strong>Duration:</strong> [Start Date] – [End Date]</p>
    <h2>Target Audience</h2>
    <ul>
      <li>Age: [Range]</li>
      <li>Location: [Regions]</li>
      <li>Interests: [Topics]</li>
      <li>Platforms: Instagram, LinkedIn, Twitter</li>
    </ul>
    <h2>Key Messages</h2>
    <ol>
      <li>[Primary message]</li>
      <li>[Secondary message]</li>
      <li>[Call to action]</li>
    </ol>
    <h2>Content Calendar</h2>
    <table>
      <tr><th>Date</th><th>Platform</th><th>Content Type</th><th>Status</th></tr>
      <tr><td>[Date]</td><td>Instagram</td><td>Carousel</td><td>Draft</td></tr>
      <tr><td>[Date]</td><td>LinkedIn</td><td>Article</td><td>In Review</td></tr>
      <tr><td>[Date]</td><td>Twitter</td><td>Thread</td><td>Scheduled</td></tr>
    </table>
    <h2>Budget</h2>
    <p>Total budget: <strong>$[Amount]</strong></p>
  `,

  "expense-report": `
    <h1>Expense Report</h1>
    <p><strong>Employee:</strong> [Name] &nbsp;|&nbsp; <strong>Department:</strong> [Dept]</p>
    <p><strong>Period:</strong> [Start Date] – [End Date]</p>
    <h2>Expenses</h2>
    <table>
      <tr><th>Date</th><th>Category</th><th>Description</th><th>Amount</th></tr>
      <tr><td>[Date]</td><td>Travel</td><td>Flight to NYC</td><td>$450</td></tr>
      <tr><td>[Date]</td><td>Accommodation</td><td>Hotel (2 nights)</td><td>$380</td></tr>
      <tr><td>[Date]</td><td>Meals</td><td>Client dinner</td><td>$120</td></tr>
      <tr><td>[Date]</td><td>Transportation</td><td>Taxi/Uber</td><td>$85</td></tr>
    </table>
    <h2>Total: $1,035</h2>
    <h2>Approval</h2>
    <p>Manager: _________________________ &nbsp; Date: _________</p>
  `,

  "performance-review": `
    <h1>Quarterly Performance Review</h1>
    <p><strong>Employee:</strong> [Name] &nbsp;|&nbsp; <strong>Review Period:</strong> Q[X] [Year]</p>
    <p><strong>Reviewer:</strong> [Manager Name] &nbsp;|&nbsp; <strong>Date:</strong> [Date]</p>
    <h2>Goals & Achievements</h2>
    <table>
      <tr><th>Goal</th><th>Target</th><th>Actual</th><th>Rating</th></tr>
      <tr><td>Revenue target</td><td>$100K</td><td>$112K</td><td>⭐⭐⭐⭐⭐</td></tr>
      <tr><td>Client satisfaction</td><td>90%</td><td>88%</td><td>⭐⭐⭐⭐</td></tr>
      <tr><td>Project delivery</td><td>On time</td><td>95%</td><td>⭐⭐⭐⭐⭐</td></tr>
    </table>
    <h2>Strengths</h2>
    <ul>
      <li>[Strength 1]</li>
      <li>[Strength 2]</li>
    </ul>
    <h2>Areas for Improvement</h2>
    <ul>
      <li>[Area 1]</li>
      <li>[Area 2]</li>
    </ul>
    <h2>Goals for Next Quarter</h2>
    <ol>
      <li>[Goal 1]</li>
      <li>[Goal 2]</li>
      <li>[Goal 3]</li>
    </ol>
  `,

  "sales-proposal": `
    <h1>Sales Proposal</h1>
    <p><strong>Prepared for:</strong> [Client Name]</p>
    <p><strong>Prepared by:</strong> [Your Company] &nbsp;|&nbsp; <strong>Date:</strong> [Date]</p>
    <h2>Executive Summary</h2>
    <p>We propose to deliver [solution description] that will help [Client Name] achieve [key benefit]. Our approach combines industry expertise with cutting-edge technology.</p>
    <h2>Proposed Solution</h2>
    <ul>
      <li><strong>Phase 1:</strong> Discovery & Strategy (2 weeks)</li>
      <li><strong>Phase 2:</strong> Design & Development (6 weeks)</li>
      <li><strong>Phase 3:</strong> Testing & Launch (2 weeks)</li>
      <li><strong>Phase 4:</strong> Support & Optimization (Ongoing)</li>
    </ul>
    <h2>Pricing</h2>
    <table>
      <tr><th>Service</th><th>Hours</th><th>Rate</th><th>Total</th></tr>
      <tr><td>Strategy & Planning</td><td>40</td><td>$150</td><td>$6,000</td></tr>
      <tr><td>Design</td><td>80</td><td>$120</td><td>$9,600</td></tr>
      <tr><td>Development</td><td>160</td><td>$140</td><td>$22,400</td></tr>
      <tr><td>QA & Testing</td><td>40</td><td>$100</td><td>$4,000</td></tr>
    </table>
    <p><strong>Total Investment: $42,000</strong></p>
    <h2>Why Choose Us</h2>
    <ol>
      <li>10+ years of industry experience</li>
      <li>100% project delivery rate</li>
      <li>Dedicated support team</li>
    </ol>
  `,

  "brand-guidelines": `
    <h1>Brand Guidelines</h1>
    <h2>Brand Overview</h2>
    <p><strong>[Company Name]</strong> represents innovation, trust, and simplicity. These guidelines ensure consistent brand representation across all channels.</p>
    <h2>Logo Usage</h2>
    <ul>
      <li>Maintain minimum clear space around the logo</li>
      <li>Never stretch, rotate, or alter logo proportions</li>
      <li>Use approved color variations only</li>
    </ul>
    <h2>Color Palette</h2>
    <table>
      <tr><th>Color</th><th>Hex</th><th>Usage</th></tr>
      <tr><td>Primary Purple</td><td>#7C3AED</td><td>Headlines, CTAs, primary actions</td></tr>
      <tr><td>Secondary Pink</td><td>#EC4899</td><td>Accents, highlights</td></tr>
      <tr><td>Dark</td><td>#1E1B4B</td><td>Body text, backgrounds</td></tr>
      <tr><td>Light Gray</td><td>#F8FAFC</td><td>Backgrounds, cards</td></tr>
    </table>
    <h2>Typography</h2>
    <p><strong>Headings:</strong> Poppins, Bold (600–700)</p>
    <p><strong>Body:</strong> Poppins, Regular (400)</p>
    <p><strong>Captions:</strong> Poppins, Light (300)</p>
    <h2>Tone of Voice</h2>
    <ul>
      <li>Professional yet approachable</li>
      <li>Clear and concise</li>
      <li>Empowering and forward-thinking</li>
    </ul>
  `,

  "sop-template": `
    <h1>Standard Operating Procedure</h1>
    <p><strong>SOP #:</strong> [Number] &nbsp;|&nbsp; <strong>Version:</strong> 1.0</p>
    <p><strong>Effective Date:</strong> [Date] &nbsp;|&nbsp; <strong>Department:</strong> [Dept]</p>
    <h2>1. Purpose</h2>
    <p>This SOP outlines the standardized procedure for [process name] to ensure consistency, efficiency, and quality.</p>
    <h2>2. Scope</h2>
    <p>This procedure applies to all [team/department] members involved in [activity].</p>
    <h2>3. Responsibilities</h2>
    <ul>
      <li><strong>Process Owner:</strong> [Name/Role]</li>
      <li><strong>Reviewers:</strong> [Names/Roles]</li>
      <li><strong>Approver:</strong> [Name/Role]</li>
    </ul>
    <h2>4. Procedure Steps</h2>
    <ol>
      <li><strong>Step 1:</strong> [Description]</li>
      <li><strong>Step 2:</strong> [Description]</li>
      <li><strong>Step 3:</strong> [Description]</li>
      <li><strong>Step 4:</strong> [Description]</li>
      <li><strong>Step 5:</strong> [Description]</li>
    </ol>
    <h2>5. Revision History</h2>
    <table>
      <tr><th>Version</th><th>Date</th><th>Author</th><th>Changes</th></tr>
      <tr><td>1.0</td><td>[Date]</td><td>[Name]</td><td>Initial version</td></tr>
    </table>
  `,

  "partnership-agreement": `
    <h1>Partnership Agreement</h1>
    <p>This Partnership Agreement is entered into on <strong>[Date]</strong> between the following parties:</p>
    <h2>Partners</h2>
    <ul>
      <li><strong>Partner A:</strong> [Name], contributing [X]% equity</li>
      <li><strong>Partner B:</strong> [Name], contributing [X]% equity</li>
    </ul>
    <h2>1. Business Purpose</h2>
    <p>The partnership shall engage in [description of business activities].</p>
    <h2>2. Capital Contributions</h2>
    <table>
      <tr><th>Partner</th><th>Contribution</th><th>Equity %</th></tr>
      <tr><td>[Partner A]</td><td>$[Amount]</td><td>[X]%</td></tr>
      <tr><td>[Partner B]</td><td>$[Amount]</td><td>[X]%</td></tr>
    </table>
    <h2>3. Profit & Loss Distribution</h2>
    <p>Profits and losses shall be divided in accordance with each partner's equity percentage.</p>
    <h2>4. Decision Making</h2>
    <p>Major decisions require unanimous consent. Day-to-day operations may be managed by designated managing partners.</p>
    <h2>5. Exit Terms</h2>
    <p>Any partner may exit with [X] days written notice. Buy-out terms shall be based on fair market valuation.</p>
    <h2>6. Signatures</h2>
    <p>Partner A: _________________________ &nbsp; Date: _________</p>
    <p>Partner B: _________________________ &nbsp; Date: _________</p>
  `,

  "budget-planner": `
    <h1>Annual Budget Planner</h1>
    <p><strong>Fiscal Year:</strong> [Year] &nbsp;|&nbsp; <strong>Department:</strong> [Dept]</p>
    <h2>Revenue Forecast</h2>
    <table>
      <tr><th>Quarter</th><th>Projected</th><th>Actual</th><th>Variance</th></tr>
      <tr><td>Q1</td><td>$250,000</td><td>$—</td><td>—</td></tr>
      <tr><td>Q2</td><td>$300,000</td><td>$—</td><td>—</td></tr>
      <tr><td>Q3</td><td>$350,000</td><td>$—</td><td>—</td></tr>
      <tr><td>Q4</td><td>$400,000</td><td>$—</td><td>—</td></tr>
    </table>
    <h2>Expense Categories</h2>
    <table>
      <tr><th>Category</th><th>Monthly Budget</th><th>Annual Budget</th></tr>
      <tr><td>Salaries & Benefits</td><td>$45,000</td><td>$540,000</td></tr>
      <tr><td>Marketing</td><td>$12,000</td><td>$144,000</td></tr>
      <tr><td>Operations</td><td>$8,000</td><td>$96,000</td></tr>
      <tr><td>Technology</td><td>$5,000</td><td>$60,000</td></tr>
      <tr><td>Office</td><td>$3,000</td><td>$36,000</td></tr>
    </table>
    <h2>Notes</h2>
    <ul>
      <li>Review budget allocations quarterly</li>
      <li>Emergency fund: 10% of total budget</li>
      <li>Approval required for expenses over $5,000</li>
    </ul>
  `,

  "meeting-minutes": `
    <h1>Meeting Minutes</h1>
    <p><strong>Date:</strong> [Date] &nbsp;|&nbsp; <strong>Time:</strong> [Time]</p>
    <p><strong>Location:</strong> [Room / Virtual Link]</p>
    <h2>Attendees</h2>
    <ul>
      <li>[Name] – [Role]</li>
      <li>[Name] – [Role]</li>
      <li>[Name] – [Role]</li>
    </ul>
    <h2>Agenda</h2>
    <ol>
      <li>Review of previous action items</li>
      <li>[Topic 2]</li>
      <li>[Topic 3]</li>
      <li>Open discussion</li>
    </ol>
    <h2>Discussion Summary</h2>
    <p>[Key points discussed during the meeting]</p>
    <h2>Action Items</h2>
    <table>
      <tr><th>Action</th><th>Owner</th><th>Deadline</th><th>Status</th></tr>
      <tr><td>[Task 1]</td><td>[Name]</td><td>[Date]</td><td>Pending</td></tr>
      <tr><td>[Task 2]</td><td>[Name]</td><td>[Date]</td><td>Pending</td></tr>
    </table>
    <h2>Next Meeting</h2>
    <p><strong>Date:</strong> [Date] &nbsp;|&nbsp; <strong>Time:</strong> [Time]</p>
  `,

  "project-proposal": `
    <h1>Project Proposal</h1>
    <p><strong>Project Name:</strong> [Name]</p>
    <p><strong>Submitted by:</strong> [Your Name] &nbsp;|&nbsp; <strong>Date:</strong> [Date]</p>
    <h2>Executive Summary</h2>
    <p>This proposal outlines the objectives, scope, and implementation plan for [project name], designed to [key benefit/objective].</p>
    <h2>Problem Statement</h2>
    <p>[Describe the current challenge or opportunity]</p>
    <h2>Proposed Solution</h2>
    <p>[Describe your proposed approach and methodology]</p>
    <h2>Timeline</h2>
    <table>
      <tr><th>Phase</th><th>Duration</th><th>Deliverables</th></tr>
      <tr><td>Research</td><td>2 weeks</td><td>Analysis report</td></tr>
      <tr><td>Planning</td><td>1 week</td><td>Project plan</td></tr>
      <tr><td>Execution</td><td>6 weeks</td><td>Final product</td></tr>
      <tr><td>Review</td><td>1 week</td><td>Evaluation report</td></tr>
    </table>
    <h2>Budget Estimate</h2>
    <p>Total estimated budget: <strong>$[Amount]</strong></p>
    <h2>Expected Outcomes</h2>
    <ol>
      <li>[Outcome 1]</li>
      <li>[Outcome 2]</li>
      <li>[Outcome 3]</li>
    </ol>
  `,

  "resume": `
    <h1>[Your Full Name]</h1>
    <p>[Email] | [Phone] | [LinkedIn] | [Location]</p>
    <h2>Professional Summary</h2>
    <p>Experienced [role] with [X] years in [industry]. Proven track record of [key achievement]. Skilled in [key skills].</p>
    <h2>Experience</h2>
    <h3>[Job Title] — [Company Name]</h3>
    <p><em>[Start Date] – [End Date]</em></p>
    <ul>
      <li>Led [project/initiative] resulting in [metric/outcome]</li>
      <li>Managed team of [X] to deliver [result]</li>
      <li>Improved [process] by [X]%</li>
    </ul>
    <h3>[Job Title] — [Company Name]</h3>
    <p><em>[Start Date] – [End Date]</em></p>
    <ul>
      <li>[Achievement 1]</li>
      <li>[Achievement 2]</li>
    </ul>
    <h2>Education</h2>
    <p><strong>[Degree]</strong> — [University Name], [Year]</p>
    <h2>Skills</h2>
    <ul>
      <li>[Skill 1], [Skill 2], [Skill 3]</li>
      <li>[Tool 1], [Tool 2], [Tool 3]</li>
    </ul>
  `,

  "business-letter": `
    <p>[Your Name]<br/>[Your Address]<br/>[City, State ZIP]<br/>[Date]</p>
    <p>[Recipient Name]<br/>[Title]<br/>[Company Name]<br/>[Address]<br/>[City, State ZIP]</p>
    <p>Dear [Recipient Name],</p>
    <p>I am writing to [purpose of the letter]. [Opening paragraph with context and reason for writing].</p>
    <p>[Body paragraph 1 — main points, supporting details, or request].</p>
    <p>[Body paragraph 2 — additional context, benefits, or next steps].</p>
    <p>Thank you for your time and consideration. I look forward to hearing from you at your earliest convenience. Please do not hesitate to contact me at [phone] or [email].</p>
    <p>Sincerely,</p>
    <p>[Your Name]<br/>[Your Title]</p>
  `,
};
