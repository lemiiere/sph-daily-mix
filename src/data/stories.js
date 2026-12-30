/**
 * SPH Daily Mix — Reusable Story Template Schema & Demonstration Content
 *
 * NOTE FOR PRESENTERS & JOURNALISTS:
 * All stories below are clearly labelled DEMONSTRATION CONTENT created for
 * the SPH x Google prototype challenge. No fabricated breaking news or real
 * reporting statistics are presented as fact.
 *
 * To publish a new Daily Mix story, duplicate a template object matching
 * STORY_TEMPLATE_SCHEMA and append it to DEMO_STORIES (or add one live
 * through the in-app Journalist Story Studio).
 */

import storyMoneyImg from '../assets/story_money.jpg';
import storyTechImg from '../assets/story_tech.jpg';
import storyLifestyleImg from '../assets/story_lifestyle.jpg';
import storyEducationImg from '../assets/story_education.jpg';
import storyEntertainmentImg from '../assets/story_entertainment.jpg';

export const IMAGE_BY_CATEGORY = {
  Money: storyMoneyImg,
  Technology: storyTechImg,
  Lifestyle: storyLifestyleImg,
  Education: storyEducationImg,
  Entertainment: storyEntertainmentImg,
};

export const TOPICS = [
  { id: 'Money', label: 'Money', color: '#C7F464', bg: '#132A1F', tagline: 'Stretching your dollar' },
  { id: 'Technology', label: 'Technology', color: '#6CE5E8', bg: '#0D2636', tagline: 'Tools, AI & digital life' },
  { id: 'Lifestyle', label: 'Lifestyle', color: '#F7B96C', bg: '#2A1F12', tagline: 'Third places & balance' },
  { id: 'Education', label: 'Education', color: '#9BB6FF', bg: '#151F3E', tagline: 'Campus to career' },
  { id: 'Entertainment', label: 'Entertainment', color: '#FF8DA1', bg: '#2E1524', tagline: 'Local gigs & culture' },
];

export const TOPIC_MAP = TOPICS.reduce((acc, topic) => {
  acc[topic.id] = topic;
  return acc;
}, {});

export const PERSONA_BY_TOPIC = {
  Money: {
    title: 'The Savvy Spender',
    blurb: 'You spotted the money moves first. Smart habits now compound later.',
  },
  Technology: {
    title: 'The Sharp Skeptic',
    blurb: 'You dig past the hype to see how tech actually helps everyday life.',
  },
  Lifestyle: {
    title: 'The City Explorer',
    blurb: 'You know where Singapore slows down, cools off, and connects after dark.',
  },
  Education: {
    title: 'The Portfolio Builder',
    blurb: 'You are connecting classrooms, side projects, and real-world skills.',
  },
  Entertainment: {
    title: 'The Culture Curator',
    blurb: 'You tune in to grassroots creativity, local sounds, and weekend energy.',
  },
};

export const STORY_TEMPLATE_SCHEMA = `{
  "id": "unique-story-slug",
  "category": "Money | Technology | Lifestyle | Education | Entertainment",
  "readMinutes": 2,
  "isDemo": true,
  "kicker": "Short 2-3 word label",
  "title": "Punchy headline (max 70 chars)",
  "summary": "One-sentence teaser for the home feed",
  "image": "/images/story_money.jpg",
  "whatsHappening": {
    "headline": "Plain-language overview",
    "body": "2-3 concise sentences explaining the story.",
    "bullets": ["Point 1", "Point 2", "Point 3"]
  },
  "whyItMatters": {
    "headline": "Why this deserves your scroll",
    "body": "Editorial framing tailored for ages 18-24.",
    "infographic": { "type": "bars | flow", "title": "...", "items": [...] }
  },
  "howItAffectsYou": [
    { "area": "Everyday SG lens", "detail": "Concrete takeaway." }
  ],
  "interactive": {
    "type": "quiz | poll",
    "prompt": "One sharp question?",
    "options": ["Option A", "Option B", "Option C"],
    "correctIndex": 1,
    "explanation": "Clear takeaway after answering."
  },
  "whatsNext": {
    "timeline": [{ "when": "This week", "what": "What to watch" }],
    "sourceLabel": "Sample source link (demo)",
    "sourceUrl": "https://www.straitstimes.com"
  },
  "previouslyOn": {
    "tag": "Follow-up update",
    "update": "One-line explainer update shown once explored."
  }
}`;

export const DEMO_STORIES = [
  {
    id: 'money-first-paycheque',
    category: 'Money',
    readMinutes: 2,
    isDemo: true,
    kicker: 'Adulting 101',
    title: 'First-Paycheque Habits: How to Keep Your Pay Without Killing the Vibe',
    summary:
      'A simple three-bucket framework young Singaporeans use to balance kopi runs, transport, and savings.',
    image: storyMoneyImg,
    whatsHappening: {
      headline: 'Budgeting guides are shifting away from strict spreadsheets',
      body: 'Instead of tracking every 50-cent coin, more young earners starting internships, NS allowances, or first jobs are splitting money automatically the day it arrives. This demonstration explainer breaks down the "automate first, spend guilt-free later" approach.',
      bullets: [
        'One account for fixed essentials like MRT/bus fares, phone bills, and meals.',
        'One untouched bucket for emergency cash and bigger future goals.',
        'One flexible "fun" allowance for weekend outings, matcha, or gigs.',
      ],
    },
    whyItMatters: {
      headline: 'Small daily leaks add up quietly over a semester',
      body: 'Here is an illustrative example comparing two ways to split a hypothetical S$1,000 monthly allowance or stipend. (Sample scenario for demonstration only — not a reported national average.)',
      infographic: {
        type: 'bars',
        title: 'Illustrative Monthly Split (Demo Example)',
        note: 'Sample framework ratios — adjust to your own income',
        items: [
          { label: 'Essentials (transit, meals, mobile)', value: 50, display: '50%', color: '#F5F0E6' },
          { label: 'Future Savings & Emergency Buffer', value: 25, display: '25%', color: '#C7F464' },
          { label: 'Guilt-Free Lifestyle & Hangouts', value: 25, display: '25%', color: '#6CE5E8' },
        ],
      },
    },
    howItAffectsYou: [
      {
        area: 'Hawker vs Café',
        detail: 'Swapping just two S$7 café drinks a week for kopitiam kopi-o creates breathing room without cancelling friends.',
      },
      {
        area: 'Transit Pass Planning',
        detail: 'Checking your monthly SimplyGo rides helps you know whether a concession pass beats pay-per-ride.',
      },
      {
        area: 'Subscription Creep',
        detail: 'Reviewing recurring music, cloud, and streaming renewals once a semester stops silent drains.',
      },
    ],
    interactive: {
      type: 'quiz',
      prompt: 'Quick check: When is the easiest time to move savings into a separate bucket?',
      options: [
        'Whatever is left over on the last day of the month',
        'Automatically right after your allowance or pay lands',
        'Only after major holiday sales are over',
      ],
      correctIndex: 1,
      explanation:
        'Paying yourself first removes willpower from the equation. Whatever stays in your spending account is genuinely yours to enjoy.',
    },
    whatsNext: {
      timeline: [
        { when: 'Today', what: 'Pick one auto-transfer rule you can stick to for 30 days.' },
        { when: 'Month 1', what: 'Audit active app subscriptions and student discount perks.' },
        { when: 'Longer Term', what: 'Revisit ratios whenever your NS, internship, or grad pay changes.' },
      ],
      sourceLabel: 'The Straits Times — Money (sample placeholder link)',
      sourceUrl: 'https://www.straitstimes.com/business/invest',
    },
    previouslyOn: {
      tag: 'Toolkit update',
      update: 'Reader checklist added: 3 zero-fee student banking habits to check before your next internship.',
    },
  },
  {
    id: 'tech-ai-study-buddies',
    category: 'Technology',
    readMinutes: 3,
    isDemo: true,
    kicker: 'Digital Literacy',
    title: 'AI Study Buddies: Where Helpful Prompts End and Thinking Begins',
    summary:
      'Poly and uni students are figuring out how to use AI to sharpen understanding instead of outsourcing it.',
    image: storyTechImg,
    whatsHappening: {
      headline: 'The smartest habit is treating AI like a tutor, not an answer key',
      body: 'Generative tools can summarise dense readings, quiz you before finals, and explain unfamiliar code in seconds. This demonstration briefing explores practical guardrails so you keep the skill—not just the finished assignment.',
      bullets: [
        'Ask AI to explain a concept three different ways or generate practice questions.',
        'Cross-check dates, laws, and Singapore-specific facts against primary sources.',
        'Avoid pasting personal IDs, private notes, or unpublished team data into prompts.',
      ],
    },
    whyItMatters: {
      headline: 'A 3-step workflow keeps you in the driver’s seat',
      body: 'In interviews and group projects, you still have to defend your reasoning out loud. Using a structured loop turns AI into a thinking multiplier rather than a shortcut.',
      infographic: {
        type: 'flow',
        title: 'The Verify-First Study Loop (Demo Guide)',
        note: 'Reusable explainer template for tech literacy stories',
        steps: [
          { num: '1', title: 'Draft your own angle first', desc: 'Spend 5 minutes outlining what you think before opening a chat.' },
          { num: '2', title: 'Stress-test with prompts', desc: 'Ask for counter-arguments, blind spots, or simpler analogies.' },
          { num: '3', title: 'Fact-check with real sources', desc: 'Verify every claim against journals, textbooks, or official SG sites.' },
        ],
      },
    },
    howItAffectsYou: [
      {
        area: 'Exam Prep',
        detail: 'Turning lecture slides into mock flashcards helps you spot weak topics fast before reading week.',
      },
      {
        area: 'Group Projects',
        detail: 'Agreeing upfront on how teammates use AI tools prevents awkward citations and uneven quality.',
      },
      {
        area: 'Job Readiness',
        detail: 'Employers increasingly look for people who can spot AI errors and edit outputs critically.',
      },
    ],
    interactive: {
      type: 'poll',
      prompt: 'Be honest: What do you use AI tools for most often?',
      options: [
        'Explaining tricky concepts & quiz prep',
        'Cleaning up drafts, emails & slides',
        'Brainstorming ideas or debugging code',
        'Still testing what actually works',
      ],
      sampleDistribution: [38, 27, 23, 12],
      explanation:
        'Demo poll note: sample preview bars are illustrative for prototype display only. Tip: pairing explanation prompts with self-quizzing boosts retention.',
    },
    whatsNext: {
      timeline: [
        { when: 'This semester', what: 'Expect clearer module-by-module guidance on disclosing AI help.' },
        { when: 'Portfolio prep', what: 'Document your process—sketches and edits—not just the final output.' },
      ],
      sourceLabel: 'The Straits Times — Tech (sample placeholder link)',
      sourceUrl: 'https://www.straitstimes.com/tech',
    },
    previouslyOn: {
      tag: 'Prompt guide',
      update: 'New slide card idea: 4 privacy checks before pasting class notes into any AI web app.',
    },
  },
  {
    id: 'lifestyle-free-third-places',
    category: 'Lifestyle',
    readMinutes: 2,
    isDemo: true,
    kicker: 'City Living',
    title: 'Night Rides & Third Places: Singapore’s Best Hangouts That Cost S$0',
    summary:
      'From park connectors to rooftop community gardens, unwinding with friends does not need a S$25 minimum spend.',
    image: storyLifestyleImg,
    whatsHappening: {
      headline: 'Zero-spend evening spots are having a quiet comeback',
      body: 'Not every catch-up has to happen inside a noisy mall or pricier café. Across Singapore, young residents are rediscovering public spaces outside home and school—called "third places"—where you can linger, cycle, or talk freely.',
      bullets: [
        'Evening rides along the Rail Corridor or Marina Barrage breeze.',
        'Community libraries and quieter reading decks open for solo resets.',
        'Neighbourhood rooftop gardens and void deck benches built for long chats.',
      ],
    },
    whyItMatters: {
      headline: 'Burnout drops when social time stops feeling expensive',
      body: 'When hanging out requires spending money every time, people retreat indoors. Mapping out low-cost third places makes staying connected with poly, JC, uni, or NS friends far easier.',
      infographic: {
        type: 'bars',
        title: 'Low-Friction Evening Reset Matrix (Illustrative)',
        note: 'Qualitative demo ratings for vibe — not surveyed data',
        items: [
          { label: 'Marina Bay / Barrage breeze', value: 92, display: 'Max chill', color: '#F7B96C' },
          { label: 'Regional Library quiet zones', value: 84, display: 'Focus mode', color: '#9BB6FF' },
          { label: 'Park Connector dusk cycling', value: 88, display: 'Active', color: '#C7F464' },
        ],
      },
    },
    howItAffectsYou: [
      {
        area: 'Friend Catch-Ups',
        detail: 'Swap one dinner reservation a fortnight for takeaway supper + Marina Barrage grass.',
      },
      {
        area: 'Solo Recharge',
        detail: 'Stepping off your phone for a 30-minute dusk walk resets your brain faster than doomscrolling.',
      },
      {
        area: 'Heat Timing',
        detail: 'Singapore cools down noticeably after 6.30pm—ideal for outdoor movement without midday glare.',
      },
    ],
    interactive: {
      type: 'poll',
      prompt: 'Pick your ideal S$0 weekend reset:',
      options: [
        'Late-evening cycle by the bay',
        'Quiet corner at a neighbourhood library',
        'Long kopi catch-up under the block',
        'Sunset walk along a park connector',
      ],
      sampleDistribution: [34, 24, 26, 16],
      explanation:
        'Demo poll note: distribution bars are illustrative placeholders for this prototype. Try adding one no-spend spot to your weekly rotation.',
    },
    whatsNext: {
      timeline: [
        { when: 'This weekend', what: 'Suggest one free hangout spot in your friend group chat.' },
        { when: 'On your map', what: 'Save two nearby late-open public study or chill spots.' },
      ],
      sourceLabel: 'The Straits Times — Life (sample placeholder link)',
      sourceUrl: 'https://www.straitstimes.com/life',
    },
    previouslyOn: {
      tag: 'Map note',
      update: 'Community list reminder: bring a reusable bottle and portable light for dusk park connector rides.',
    },
  },
  {
    id: 'education-micro-projects',
    category: 'Education',
    readMinutes: 2,
    isDemo: true,
    kicker: 'Campus to Career',
    title: 'Skills Over Paper? Why Tiny Side Projects Stand Out in Interviews',
    summary:
      'Grades still open doors, but a weekend prototype or community project gives recruiters something real to talk about.',
    image: storyEducationImg,
    whatsHappening: {
      headline: 'Portfolios are becoming the easiest way to show how you think',
      body: 'Across design, media, tech, business, and communications, hiring managers often scan dozens of similar résumés. This demonstration brief shows how one concrete, well-documented mini project makes your application memorable.',
      bullets: [
        'Document a problem you solved for a CCA, hawker stall, or class group.',
        'Focus on clear storytelling: goal, constraint, what you built, and what you learned.',
        'Small finished projects beat massive half-finished ideas every time.',
      ],
    },
    whyItMatters: {
      headline: 'You don’t need a dream internship to build proof of work',
      body: 'Here is a simple blueprint any student or NSman can finish across two weekends using free tools.',
      infographic: {
        type: 'flow',
        title: 'Two-Weekend Portfolio Blueprint (Demo)',
        note: 'Template graphic showcasing SPH explainer components',
        steps: [
          { num: '1', title: 'Spot one real annoyance', desc: 'A confusing CCA sign-up, study guide, or local info gap.' },
          { num: '2', title: 'Ship a scrappy version', desc: 'Build a slide deck, prototype, short video, or tiny web tool.' },
          { num: '3', title: 'Share the before & after', desc: 'Write three short bullets explaining the tradeoff you made.' },
        ],
      },
    },
    howItAffectsYou: [
      {
        area: 'Internship Interviews',
        detail: 'Showing a live link or visual story shifts the interview from quiz questions to a real conversation.',
      },
      {
        area: 'CCA Experience',
        detail: 'Reframe committee work with concrete outcomes—turnout, process changes, or assets shipped.',
      },
      {
        area: 'Confidence Boost',
        detail: 'Completing one tiny project teaches you how you actually work under constraints.',
      },
    ],
    interactive: {
      type: 'quiz',
      prompt: 'Which makes a stronger portfolio case study for a first internship?',
      options: [
        'Listing 12 software tools with no examples',
        'One small finished project explaining the problem and your role',
        'A 20-page essay with no visuals or summary',
      ],
      correctIndex: 1,
      explanation:
        'Clarity wins. Recruiters spend seconds scanning each portfolio—a crisp, finished example with your reasoning immediately builds trust.',
    },
    whatsNext: {
      timeline: [
        { when: 'Before break', what: 'Save screenshots and drafts from your best school module.' },
        { when: 'Next 2 weeks', what: 'Turn one finished piece into a clean one-page showcase.' },
      ],
      sourceLabel: 'The Straits Times — Singapore / Education (sample placeholder)',
      sourceUrl: 'https://www.straitstimes.com/singapore/parenting-education',
    },
    previouslyOn: {
      tag: 'Workshop note',
      update: 'Tip added: pair every project screenshot with one sentence on what you would improve in version 2.',
    },
  },
  {
    id: 'entertainment-indie-scene',
    category: 'Entertainment',
    readMinutes: 2,
    isDemo: true,
    kicker: 'Local Culture',
    title: 'From Bedroom Demos to Bayfront Stages: How SG Indie Keeps Growing',
    summary:
      'Small acoustic sets, pop-up listening rooms, and creator collectives are building a loyal local crowd.',
    image: storyEntertainmentImg,
    whatsHappening: {
      headline: 'Intimate live experiences are competing with big arena tours',
      body: 'While international stadium shows dominate headlines, grassroots gigs, zine fairs, and outdoor bayfront sets are drawing younger listeners who want closer connections with local artists.',
      bullets: [
        'Low-cost or free community showcases lower the barrier to discovering new acts.',
        'Short-form clips help bedroom musicians find listeners before their first EP.',
        'Independent spaces double as hangouts where musicians, photographers, and fans mingle.',
      ],
    },
    whyItMatters: {
      headline: 'A healthy scene runs on curiosity, not just headline acts',
      body: 'Showing up for a local open mic or spinning a homegrown playlist turns passive scrolling into real community memory.',
      infographic: {
        type: 'flow',
        title: 'How a Local Track Travels (Demo Explainer)',
        note: 'Illustrative pathway for grassroots artists',
        steps: [
          { num: '1', title: 'Bedroom demo', desc: 'Recorded on a laptop and shared as a 20-second clip.' },
          { num: '2', title: 'Community gig', desc: 'Played live at a pop-up room, campus night, or indie café.' },
          { num: '3', title: 'Word-of-mouth loop', desc: 'Fans tag friends, creating repeat crowds and collabs.' },
        ],
      },
    },
    howItAffectsYou: [
      {
        area: 'Budget-Friendly Nights Out',
        detail: 'Many local showcases and outdoor performances cost a fraction of arena tickets—or nothing at all.',
      },
      {
        area: 'Creative Collabs',
        detail: 'If you shoot video, design posters, or write reviews, local bands always love fresh collaborators.',
      },
      {
        area: 'Playlist Discovery',
        detail: 'Adding two Singapore artists to your commute mix gives you a fresher soundtrack to the MRT ride.',
      },
    ],
    interactive: {
      type: 'quiz',
      prompt: 'What helps an emerging local artist most right after you enjoy their live set?',
      options: [
        'Saving their track and sharing it with a friend who matches the vibe',
        'Waiting until they headline a huge stadium to tell people',
        'Leaving the video saved privately in your camera roll forever',
      ],
      correctIndex: 0,
      explanation:
        'Direct saves and word-of-mouth recommendations signal algorithms and help small acts fill the next room.',
    },
    whatsNext: {
      timeline: [
        { when: 'This Friday', what: 'Queue one local indie release for your commute home.' },
        { when: 'Next month', what: 'Check campus or community arts calendars for free outdoor sets.' },
      ],
      sourceLabel: 'The Straits Times — Entertainment (sample placeholder)',
      sourceUrl: 'https://www.straitstimes.com/life/entertainment',
    },
    previouslyOn: {
      tag: 'Scene spotlight',
      update: 'Weekend cue: outdoor bayfront acoustic evenings pair nicely with a portable mat and friends.',
    },
  },
];
