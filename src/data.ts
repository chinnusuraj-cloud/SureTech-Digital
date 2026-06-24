import { ServiceDetail, PortfolioItem, TeamMember, BlogPost, Testimonial } from './types';

export const servicesData: ServiceDetail[] = [
  {
    id: 'seo-optimization',
    title: 'SEO Optimization',
    category: 'digital-marketing',
    categoryLabel: 'Digital Marketing',
    shortDesc: 'Drive high-quality organic traffic, improve search engine visibility, and dominate keyword rankings.',
    overview: 'Our Search Engine Optimization (SEO) services are designed to improve your organic footprint on search engines like Google. We use state-of-the-art diagnostic audits, strategic keyword research, technical performance improvements, and white-hat link-earning strategies to raise your search engine rankings and increase real human clicks.',
    benefits: [
      'Increase organic search volume by over 150% in 6 months.',
      'Achieve top rankings for high-intent transactional keywords.',
      'Improve website page loading speeds, Core Web Vitals, and technical health.',
      'Enhance conversion rates with on-page intent optimization.',
      'Gain local dominance with optimized Google Business Profile optimization.'
    ],
    workProcess: [
      { step: 1, title: 'SEO Audit & Keyword Discovery', description: 'We perform an intensive technical audit and search intent analysis to identify low-hanging fruit and high-impact search phrases.' },
      { step: 2, title: 'On-Page & Technical Enhancements', description: 'Our developers and content teams optimize metadata, headers, structure, speed, and mobile-responsiveness.' },
      { step: 3, title: 'Strategic Content & Link Earning', description: 'We produce authoritative resource articles and build premium contextual backlinks to expand your domain authority.' },
      { step: 4, title: 'Monthly Tracking & Refinement', description: 'We monitor organic rankings, search impressions, click-through rates, and adjust strategies dynamically.' }
    ],
    faqs: [
      { question: 'How long does it take to see tangible SEO results?', answer: 'Generally, noticeable changes in organic traffic and domain rankings take between 3 to 6 months of steady optimization. SEO is a long-term compound asset that continues to yield free organic traffic for years.' },
      { question: 'What is the difference between On-Page and Off-Page SEO?', answer: 'On-Page SEO involves optimizing elements directly on your website (such as content, HTML code, image alt text, and internal links). Off-Page SEO focuses on building signals outside your website (such as earning high-quality backlinks, social shares, and brand mentions).' },
      { question: 'Do you guarantee number 1 rankings on Google?', answer: 'No honest agency can guarantee a specific spot due to Google’s shifting ranking algorithms. However, we have a 98% track record of securing first-page placements for our clients within their target industries.' }
    ],
    stats: [
      { label: 'Avg. Traffic Growth', value: '185%' },
      { label: 'Keywords in Top 3', value: '1,200+' },
      { label: 'Organic Revenue Lift', value: '45%' }
    ]
  },
  {
    id: 'google-ads-ppc',
    title: 'Google Ads PPC',
    category: 'digital-marketing',
    categoryLabel: 'Digital Marketing',
    shortDesc: 'Achieve instant visibility and generate rapid, measurable sales through highly targeted search and display ads.',
    overview: 'Our Google Ads Pay-Per-Click (PPC) management services maximize your return on ad spend (ROAS). We design high-converting, smart campaign structures on the Search Network, Performance Max, Display, and YouTube to capture active buyer search traffic exactly when they are ready to purchase.',
    benefits: [
      'Instant search visibility within hours of launching a campaign.',
      'Hyper-targeted keyword selection targeting buyers with immediate commercial intent.',
      'Sophisticated A/B split-testing of ad copy, landing pages, and assets.',
      'Strict budget monitoring to reduce wasted spend and optimize Cost-Per-Acquisition (CPA).',
      'Advanced conversion tracking and detailed revenue attribution.'
    ],
    workProcess: [
      { step: 1, title: 'Competitor Analysis & Keyword Mapping', description: 'We analyze competitor bids, discover highly profitable search queries, and define target audience segments.' },
      { step: 2, title: 'Campaign Architecture & Ad Creative', description: 'We compose compelling ad copies and structure ad groups for high Quality Scores, lowering your cost per click.' },
      { step: 3, title: 'Landing Page Intent Matching', description: 'We build or optimize landing pages specifically matched to search intents to boost immediate signup/purchase conversions.' },
      { step: 4, title: 'Daily Bid Optimization & Negative Keywords', description: 'We use smart bidding algorithms and curate negative keyword lists daily to ensure maximum ROAS.' }
    ],
    faqs: [
      { question: 'What is a typical Return on Ad Spend (ROAS) to expect?', answer: 'While it varies by industry, our campaigns average a 3.5x to 6x ROAS. We prioritize profitable conversions over simple click volume.' },
      { question: 'Do you charge a percentage of the ad spend?', answer: 'We offer flexible flat-monthly fees or tiered pricing based on the size and complexity of your ad spend, keeping our incentives aligned with your growth.' },
      { question: 'Will we own our Google Ads account?', answer: 'Absolutely. You retain 100% ownership of your Google Ads account, and we link to it securely through our Google MCC Agency account.' }
    ],
    stats: [
      { label: 'Average ROAS Increase', value: '4.2x' },
      { label: 'Lower Cost Per Acquisition', value: '-32%' },
      { label: 'Total Managed Spend', value: '$4M+' }
    ]
  },
  {
    id: 'content-marketing',
    title: 'Content Marketing',
    category: 'digital-marketing',
    categoryLabel: 'Digital Marketing',
    shortDesc: 'Engage, educate, and convert your target audience with premium, authority-building written assets.',
    overview: 'We develop comprehensive content calendars and write deeply researched articles, ebooks, whitepapers, and guides. By crafting stellar written assets that satisfy search queries and address buyer paint points, we position your business as an undeniable thought-leader.',
    benefits: [
      'Establishes deep authority and customer trust before they contact your sales team.',
      'Fuels your SEO, email newsletters, and social media channels with fresh content.',
      'Attracts high-value backlinks naturally from reputable industry publishers.',
      'Generates 3x more inbound leads than outbound marketing at a fraction of the cost.',
      'Addresses frequent sales objections and shortens your sales cycles.'
    ],
    workProcess: [
      { step: 1, title: 'Audience Persona & Topic Research', description: 'We model customer pain points, common queries, and map out strategic topics corresponding to the buying cycle.' },
      { step: 2, title: 'Content Calendar & Strategy Outline', description: 'We plan 3-6 months of editorial themes, prioritizing high-intent topics and organic traffic opportunities.' },
      { step: 3, title: 'Premium Copywriting & Editorial Review', description: 'Our subject-matter writers draft highly compelling, actionable, and structured copies reviewed by editors.' },
      { step: 4, title: 'Distribution & Optimization', description: 'We publish, format with responsive media, and distribute via social, email, and external outreach networks.' }
    ],
    faqs: [
      { question: 'What kind of content formats do you specialize in?', answer: 'We produce SEO-optimized blog posts, complete whitepapers, technical documentation summaries, engaging newsletters, and premium lead magnets such as checklists or downloadable guides.' },
      { question: 'Who writes our content? Do they understand our industry?', answer: 'We pair your brand with specialized writers who have backgrounds in your specific domain (e.g., tech, finance, e-commerce, real estate). Every piece goes through senior editorial checks.' },
      { question: 'How is content performance measured?', answer: 'We measure success through reader dwell-time, organic social shares, inbound referral backlinks, newsletter signups, and downstream conversion attribution.' }
    ],
    stats: [
      { label: 'Avg. Reader Dwell Time', value: '4.2m' },
      { label: 'Inbound Leads Generated', value: '3,500+' },
      { label: 'E-books / Whitepapers', value: '250+' }
    ]
  },
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    category: 'social-growth',
    categoryLabel: 'Social Growth',
    shortDesc: 'Cultivate an active brand community, increase engagement, and drive high-intent social traffic.',
    overview: 'Social Media is your digital storefront. We design custom interactive templates, write high-converting copy, schedule multi-platform posts, and run premium community moderation campaigns across LinkedIn, Instagram, Facebook, and Twitter to humanize your business and capture market share.',
    benefits: [
      'Build a vibrant, loyal community of highly interactive brand advocates.',
      'Increase customer reach and brand familiarity with premium visual assets.',
      'Drive high-intent traffic directly to specific promotion and landing pages.',
      'Gain real-time feedback and direct customer service opportunities.',
      'Leverage powerful algorithmic organic viral reach with short-form videos.'
    ],
    workProcess: [
      { step: 1, title: 'Social Brand Audit', description: 'We evaluate your current social channels, analyze your competitors, and define your brand tone of voice.' },
      { step: 2, title: 'Visual Theme & Asset Design', description: 'Our visual designers build high-quality responsive social media templates, icons, and video presets.' },
      { step: 3, title: 'Editorial Scheduling & Copywriting', description: 'We outline content themes, compose engaging captions, and coordinate automated optimal scheduling.' },
      { step: 4, title: 'Community Engagement & Listening', description: 'We monitor mentions, reply to DMs, respond to comments, and gather brand sentiment insights.' }
    ],
    faqs: [
      { question: 'Which social media channels should my business focus on?', answer: 'For B2B brands, we heavily prioritize LinkedIn and Twitter. For B2C and consumer-centric brands, we recommend Instagram, YouTube Shorts, and Facebook. We construct a bespoke multi-channel matrix for your goals.' },
      { question: 'Do you create videos or reels?', answer: 'Yes! We conceptualize, script, and edit high-quality short-form vertical videos (Reels, Shorts) using animations and motion typography.' },
      { question: 'How often will you publish posts?', answer: 'Typically, we recommend 3 to 5 high-value posts per week depending on the platform. Quality and consistency always win over sheer frequency.' }
    ],
    stats: [
      { label: 'Follower Growth Rate', value: '+140%' },
      { label: 'Total Social Reach', value: '5M+' },
      { label: 'Direct Message Leads', value: '1,800+' }
    ]
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing',
    category: 'social-growth',
    categoryLabel: 'Social Growth',
    shortDesc: 'Nurture cold leads and drive recurring sales with beautiful automated email flows and newsletters.',
    overview: 'Our email marketing specialists craft high-converting lifecycle newsletters, automated welcome sequences, behavioral triggers, and cart abandonment sequences. By segmenting lists and testing compelling copy, we ensure your brand remains top-of-mind and delivers consistent sales.',
    benefits: [
      'Direct, algorithm-free communication channel straight to your target audience.',
      'High-converting, hyper-segmented drip flows triggering on real user behaviors.',
      'Average campaign open rates exceeding 25-30% in saturated markets.',
      'Consistent, predictable source of sales and customer retention revenue.',
      'Strict compliance with CAN-SPAM, GDPR, and modern email deliverability guidelines.'
    ],
    workProcess: [
      { step: 1, title: 'Subscriber List Audit & Setup', description: 'We cleanse existing lists, set up modern CRM segmentations, and configure sender deliverability records.' },
      { step: 2, title: 'Lead Magnet & Form Design', description: 'We design responsive popups and lead capture forms to convert passive web traffic into email contacts.' },
      { step: 3, title: 'Automated Drip & Campaign Copy', description: 'We compose high-converting, personalized copy and design beautiful, lightweight, fast-loading email layouts.' },
      { step: 4, title: 'A/B Subject Line & CTA Testing', description: 'We constantly split-test titles, send-times, button positions, and layout hierarchies to improve conversion.' }
    ],
    faqs: [
      { question: 'Which email platforms do you support?', answer: 'We are certified experts in Klaviyo, Mailchimp, ActiveCampaign, HubSpot, and Brevo. We adapt to your current CRM or assist in a clean migration.' },
      { question: 'How do you prevent emails from landing in the spam folder?', answer: 'We configure essential technical security records (SPF, DKIM, DMARC), implement strict list-hygiene protocols, and monitor IP sender reputations daily.' },
      { question: 'How frequently should we send marketing emails?', answer: 'We typically recommend 1-2 curated newsletters per week paired with automated background flows that only trigger on user actions.' }
    ],
    stats: [
      { label: 'Average Open Rate', value: '31.4%' },
      { label: 'Email Revenue share', value: '38%' },
      { label: 'Click-Through Rate', value: '4.8%' }
    ]
  },
  {
    id: 'branding-strategy',
    title: 'Branding Strategy',
    category: 'social-growth',
    categoryLabel: 'Social Growth',
    shortDesc: 'Position your business for success with cohesive brand manuals, messaging guidelines, and logos.',
    overview: 'Branding is how your customers feel. Our team collaborates with you to craft visual identity systems, modern typography palettes, color guidelines, core brand purposes, and comprehensive brand books. We build distinct, modern identities that commands industry respect.',
    benefits: [
      'Command premium pricing by establishing a highly polished brand image.',
      'Create unified internal and external consistency across every client touchpoint.',
      'Differentiate instantly from lookalike competitors with custom-themed visuals.',
      'Clarify your value proposition with concise corporate storytelling.',
      'Obtain vector-perfect visual guidelines suitable for any web or print application.'
    ],
    workProcess: [
      { step: 1, title: 'Brand Discovery & Positioning', description: 'We research your core target buyers, company values, competitor layouts, and market opportunities.' },
      { step: 2, title: 'Visual Directions & Concepts', description: 'We draft multiple mood boards, typographic pairs, logos, and custom color accents for selection.' },
      { step: 3, title: 'Comprehensive Brand Guidelines', description: 'We document standard typography hierarchies, precise spacing rules, correct logo usage, and brand colors.' },
      { step: 4, title: 'Asset Rollout & Deployment', description: 'We bundle all premium vector, print, web format assets, templates, and social presentation assets.' }
    ],
    faqs: [
      { question: 'What is included in a typical Brand Book?', answer: 'A standard Brand Book includes corporate values, logo usage rules (spacing, background rules), primary/secondary typography pairings, customized color codes (HEX, RGB, CMYK), and stationery design files.' },
      { question: 'Can you help update and redesign an existing brand?', answer: 'Yes! We specialize in modern "brand updates" and full strategic rebrands. We help mature companies modernize their visual appearance while retaining brand recognition.' },
      { question: 'How long does a complete branding project take?', answer: 'A standard branding and identity phase takes 4 to 6 weeks. This includes client interviews, market research, initial drafts, edits, and final deliveries.' }
    ],
    stats: [
      { label: 'Rebrand Launches', value: '45+' },
      { label: 'Brand Recognition Lift', value: '75%' },
      { label: 'Client Satisfaction', value: '100%' }
    ]
  },
  {
    id: 'website-development',
    title: 'Website Development',
    category: 'web-solutions',
    categoryLabel: 'Web Solutions',
    shortDesc: 'Build blazing-fast, modern, conversion-optimized corporate web platforms tailored to your business.',
    overview: 'We build custom corporate websites using React, Node.js, and modern lightweight frameworks. Our design philosophy prioritizes lightning-fast performance, accessibility, responsive desktop-and-mobile frameworks, and clean codebases engineered from scratch for high conversions.',
    benefits: [
      'Stellar desktop and mobile responsive layouts for premium user experience.',
      'Blazing-fast load times (sub-1.5s) ensuring lower bounce rates.',
      'Seamless CMS integrations (WordPress, Headless CMS, custom dashboards).',
      'Clean, search-engine-friendly code architecture ready for immediate SEO rankings.',
      'Robust security configurations with SSL encryption and DDoS protection.'
    ],
    workProcess: [
      { step: 1, title: 'Wireframes & Interactive Prototypes', description: 'We design high-fidelity user flows and visual prototypes to map out and finalize user experiences.' },
      { step: 2, title: 'Performance-Driven Development', description: 'Our front-end experts write lightweight, responsive code utilizing modular React layouts.' },
      { step: 3, title: 'CMS & API Connections', description: 'We integrate headless content management systems, database structures, CRM tracking tools, and API feeds.' },
      { step: 4, title: 'Comprehensive Speed & Quality Check', description: 'We run rigorous multi-device responsive QA, cross-browser audits, and speed optimization checks.' }
    ],
    faqs: [
      { question: 'Will my website be mobile-friendly?', answer: 'Yes. Every website we build is developed from the ground up to be fully mobile responsive. It will look beautiful and perform perfectly on iPhones, Androids, tablets, and wide-screen desktops.' },
      { question: 'Can we edit and manage the website content ourselves?', answer: 'Yes! We configure intuitive content dashboards or headless CMS dashboards (like Sanity, Strava, or WordPress) so you can easily write blogs, add projects, and swap photos.' },
      { question: 'How long does a typical website development project take?', answer: 'A custom business website takes 4 to 8 weeks depending on the number of pages, structural integrations, and custom animations requested.' }
    ],
    stats: [
      { label: 'Avg. Load Speed Rank', value: '98/100' },
      { label: 'Mobile Conversion Lift', value: '55%' },
      { label: 'Sites Delivered', value: '180+' }
    ]
  },
  {
    id: 'landing-page-design',
    title: 'Landing Page Design',
    category: 'web-solutions',
    categoryLabel: 'Web Solutions',
    shortDesc: 'Convert paid traffic into leads and customers with premium, distraction-free landing page architecture.',
    overview: 'Paid traffic requires highly specific landing pages. We design responsive, beautifully visual, single-focus layouts utilizing psychological persuasion principles, clean typography, fast loading speeds, and unmistakable calls-to-action to maximize your ad spend efficiency.',
    benefits: [
      'Boost direct conversion rates by up to 2x compared to standard homepage links.',
      'Distraction-free page structural layouts focused 100% on a single signup or product conversion.',
      'Incredibly fast responsive loading (sub-1 second) preventing bounce-offs from mobile ad clicks.',
      'Seamless webhook integrations feeding leads directly into your HubSpot, Klaviyo, or CRM.',
      'Complete dynamic visual sections customized to match your active social or search ads.'
    ],
    workProcess: [
      { step: 1, title: 'Offer Clarification', description: 'We extract the core hook, customer benefits, and key value proposition to shape the single-focus page narrative.' },
      { step: 2, title: 'Frictionless Form Design', description: 'We architect clean, responsive, single-stage or multi-stage checkout and inquiry forms to reduce completion friction.' },
      { step: 3, title: 'Visual & Interactive Coding', description: 'We compile highly interactive landing layouts styled with premium Tailwind utility classes and animations.' },
      { step: 4, title: 'Split Testing Setup', description: 'We configure and deploy immediate variations of headlines and buttons to track conversion peaks.' }
    ],
    faqs: [
      { question: 'Why can’t I just run ads to my website homepage?', answer: 'Homepages have dozens of distraction paths (e.g. navigation links, about summaries, general footer links) that lower buyer focus. A landing page removes these, channeling visitors exclusively into a high-intent form.' },
      { question: 'Are landing pages integrated with our main domain?', answer: 'Yes. We host landing pages under custom subdomains (e.g., promo.yourdomain.com) or direct paths on your primary website.' },
      { question: 'Do you write the copywriting for the landing page?', answer: 'Yes! We handle everything: premium sales copywriting, responsive wireframes, visual design, custom coding, and integration.' }
    ],
    stats: [
      { label: 'Average Landing Conv.', value: '12.4%' },
      { label: 'Lead Cost Reduction', value: '-40%' },
      { label: 'Pages Created', value: '350+' }
    ]
  },
  {
    id: 'analytics-reporting',
    title: 'Analytics Reporting',
    category: 'web-solutions',
    categoryLabel: 'Web Solutions',
    shortDesc: 'Gain crystal-clear business insights with custom automated KPI dashboards and tracking setups.',
    overview: 'Stop guessing. Our tracking experts implement comprehensive Google Analytics 4 (GA4), Google Tag Manager (GTM), custom pixel setups, and build real-time automated Looker Studio dashboards that display your actual cost-per-lead, lifetime value, and ROI in plain English.',
    benefits: [
      'Accurate conversion tracking resolving attribution challenges across channels.',
      'Beautiful automated Looker Studio KPI dashboards matching your exact business metrics.',
      'Eliminate tracking gaps and duplicated purchase pixels with Google Tag Manager.',
      'Track custom interactive events (e.g., video plays, precise scroll depth, file downloads).',
      'Data-driven confidence to allocate marketing budgets to high-performance assets.'
    ],
    workProcess: [
      { step: 1, title: 'Measurement Audit', description: 'We map out your current tracking setups, identifying double-counted conversion tags or attribution blind spots.' },
      { step: 2, title: 'Server-Side Tagging & Pixels', description: 'We implement Google Tag Manager, GA4, Meta Conversion API, and AdWords tags for resilient cookie tracking.' },
      { step: 3, title: 'Custom Dashboard Synthesis', description: 'We construct a real-time responsive dashboard showcasing leads, spend, CAC, revenue, and customer journeys.' },
      { step: 4, title: 'Training & Continuous Auditing', description: 'We train your key executives to interpret dashboard trends and review tag reliability monthly.' }
    ],
    faqs: [
      { question: 'Are our dashboard reports static PDFs?', answer: 'No. We configure live, interactive digital dashboards on Looker Studio. You can adjust the date ranges, filter by marketing channels, or drill down into specific landing pages with one click.' },
      { question: 'Why is standard Google Analytics GA4 not enough?', answer: 'GA4 requires extensive custom tag mapping and goal setups to track specific buttons, forms, and product purchases accurately. We customize it to your unique sales funnel.' },
      { question: 'What is the benefit of Server-Side Tagging?', answer: 'Server-Side Tagging bypasses browser-based adblockers and Apple iOS privacy limitations, preserving up to 30% of conversion data that would otherwise be lost.' }
    ],
    stats: [
      { label: 'Data Accuracy Rank', value: '100%' },
      { label: 'Tracking Setup Audits', value: '120+' },
      { label: 'Decisions Fueled', value: '1,000+' }
    ]
  }
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'eco-solar-brand',
    title: 'EcoSolar Global Campaign',
    category: 'Marketing Campaign',
    client: 'EcoSolar Solutions',
    description: 'A comprehensive lead-generation SEO and PPC program that captured premium residential solar search volume, generating hundreds of solar consults monthly.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    metrics: '340% Lift in Leads | 3.8x ROI',
    tags: ['Google Ads', 'SEO Optimization', 'Landing Page Design']
  },
  {
    id: 'apex-saas-platform',
    title: 'Apex CRM Web Platform',
    category: 'Website Development',
    client: 'Apex SaaS Technologies',
    description: 'Designed and developed a blazing-fast React marketing platform featuring premium page speed metrics, custom product demos, and direct HubSpot integrations.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    metrics: '0.8s Load Speed | +58% Signups',
    tags: ['React', 'Tailwind CSS', 'API Integration']
  },
  {
    id: 'health-app-rebrand',
    title: 'Vira Health Visual Identity',
    category: 'Client Success',
    client: 'Vira Health Inc.',
    description: 'Created a complete brand transformation containing typography guidelines, customized icons, social styles, and responsive packaging assets to prepare for Series-A funding.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80',
    metrics: 'Series A Raised | 100% Brand Guide Adhered',
    tags: ['Branding Strategy', 'Logo Design', 'Brand Book']
  },
  {
    id: 'zenith-ecom-scaling',
    title: 'Zenith Retail Paid Social',
    category: 'Growth Case Study',
    client: 'Zenith Apparel',
    description: 'Scaled Facebook and Google Ads campaigns from $5k/mo to $80k/mo using deep product audience catalog segmentations and high-converting creative ad structures.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    metrics: '5.2x Return on Ad Spend (ROAS)',
    tags: ['Social Media Marketing', 'Google Ads', 'Email Automation']
  },
  {
    id: 'pro-analytics-dashboard',
    title: 'Fintech Corp Analytics Suite',
    category: 'Growth Case Study',
    client: 'Fintech Partners LLC',
    description: 'Configured robust server-side GTM tagging, customized cohort dashboards, and cross-domain tracking maps for secure premium accounting networks.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    metrics: '100% Tracking Attribution | GA4 Custom Mapping',
    tags: ['Analytics Reporting', 'Google Tag Manager', 'Dashboards']
  },
  {
    id: 'organic-flow-seo',
    title: 'OrganicFlow B2B SEO Growth',
    category: 'Marketing Campaign',
    client: 'Flow SaaS',
    description: 'Conducted rigorous keyword mapping and created 150 comprehensive resources, elevating domain ranking and securing top-three spots for key business terms.',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80',
    metrics: '120k Monthly Organic Visits (+210%)',
    tags: ['SEO Optimization', 'Content Marketing', 'Link Earning']
  }
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Siddharth Varma',
    role: 'Founder & Managing Director',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    bio: 'Siddharth has over 12 years of experience building scalable marketing frameworks and digital platforms. He coordinates operations and strategy directly at SureTech Digital.',
  },
  {
    name: 'Anjali Sharma',
    role: 'Head of Performance Marketing',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    bio: 'Anjali leads the SEO and Paid Search divisions. She is certified in advanced Google Ads structures and has managed over $10M in lifetime ad budgets.',
  },
  {
    name: 'Vikram K.',
    role: 'Lead Web Architect',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Vikram specializes in modern high-performance React applications, headless CMS builds, and serverless architectures. He ensures our clients have the fastest pages in town.',
  },
  {
    name: 'Nisha Reddy',
    role: 'Director of Brand Strategy',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    bio: 'Nisha is an expert in design psychology and digital storytelling. She oversees visual designs, typography pairings, and brand books for clients worldwide.',
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'seo-tips-2026',
    title: '10 Vital SEO Strategies to Dominate Search in 2026',
    category: 'SEO Tips',
    date: 'June 18, 2026',
    author: 'Siddharth Varma',
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Discover how Google’s core algorithm changes are shifting traffic reward criteria and how to optimize your technical site framework for voice search and user intents.',
    readTime: '6 min read',
    content: 'The search landscape has shifted dramatically in 2026. With AI-driven search overviews and conversational answers taking up more premium screen real estate on Google, standard keyword stuffing is officially obsolete. To win organic rankings today, brands must focus on: 1) Content depth and first-person expert credibility (EEAT), 2) Optimizing websites for direct questions rather than simple phrases, and 3) Superior mobile loading times. Learn how we adapted our client sites to maintain top rankings.'
  },
  {
    id: 'google-ads-ppc-guide',
    title: 'The Blueprint for High-ROAS Google Ads PPC Campaigns',
    category: 'Google Ads Guide',
    date: 'June 12, 2026',
    author: 'Anjali Sharma',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Stop wasting dollars on negative keywords or wrong bidding models. Read our exact formula to structure campaigns for 4x+ ROI and high-quality clicks.',
    readTime: '8 min read',
    content: 'Many businesses make the mistake of setting up dynamic search campaigns and letting them run on auto-pilot. In this comprehensive guide, we explain the necessity of building hyper-tight ad groups, compiling rigorous negative keyword lists on a daily basis, and matching search queries to customized landing pages. We also break down how to correctly leverage Google’s Performance Max machine learning bidding without letting it drain your daily budget.'
  },
  {
    id: 'marketing-trends-digital',
    title: 'Why Full-Funnel Marketing Is Replacing Single-Channel Ads',
    category: 'Marketing Trends',
    date: 'June 05, 2026',
    author: 'Nisha Reddy',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    excerpt: 'Acquiring clients is becoming expensive. Discover why integrating branding, organic SEO, and automated email cycles yields lower acquisition costs.',
    readTime: '5 min read',
    content: 'Relying exclusively on paid social ads is a high-risk strategy. With shifting tracking privacy rules and rising costs-per-thousand (CPMs), premium agencies are shifting toward full-funnel experiences. By creating engaging content first, capturing emails with valuable lead magnets, and retargeting warm audiences with strategic search ads, you lower acquisition costs by up to 50%.'
  },
  {
    id: 'social-media-growth-tactics',
    title: 'Organic Social Media Tactics to Drive B2B Website Leads',
    category: 'Social Media Growth Tips',
    date: 'May 28, 2026',
    author: 'Nisha Reddy',
    image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=800&q=80',
    excerpt: 'B2B social marketing doesn’t have to be boring. Learn how our clients use personal storytelling and custom visual carousels to drive high-intent sales bookings.',
    readTime: '7 min read',
    content: 'Many business-to-business executives assume social media is only for cosmetic consumer items. In reality, decision-makers scroll LinkedIn and Twitter looking for answers to operational bottlenecks. We detail our exact strategy for turning complex company methodologies into engaging micro-slides, visual infographics, and case study breakdowns that naturally lead users to click "Book a Consult".'
  }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Rajesh Naidu',
    role: 'VP of Growth',
    company: 'Fintech Spark India',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    quote: 'SureTech Digital completely overhauled our lead-acquisition funnel. Their technical SEO audit alone uncovered major speed blocks, and our organic conversions shot up 140%.'
  },
  {
    name: 'Sarah Jenkins',
    role: 'Founder & CEO',
    company: 'EcoClean Global',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    quote: 'The Google Ads campaigns managed by Anjali’s team achieve a steady 4.5x ROAS month after month. They are extremely transparent, data-driven, and highly professional.'
  },
  {
    name: 'Amit Patel',
    role: 'Director of Technology',
    company: 'Zenith Logistics',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    quote: 'Our new corporate React website is blazing fast and mobile-responsive. SureTech Digital delivered on time and integrated our CRM flows flawlessly. Highly recommended!'
  }
];

export const clientLogos = [
  { name: 'Apex Tech', logo: '▲ ApexTech' },
  { name: 'EcoSolar', logo: '☀ EcoSolar' },
  { name: 'Vira Health', logo: '❖ ViraHealth' },
  { name: 'Fintech Partners', logo: '◆ FintechPrt' },
  { name: 'Zenith Apparel', logo: '● ZenithApp' },
  { name: 'OrganicFlow', logo: '☁ OrgFlow' }
];
