'use client'

import { WeekCampaign, CampaignPost, MonthlyCampaign } from '@/types/campaigns'
import { WSP_SERVICES, ServiceKey } from '@/lib/wsp-data'

// Service rotation for 12 months — cycles through WSP offerings
const SERVICE_ROTATION: ServiceKey[] = [
  'seo', 'local', 'automation', 'ai',
  'web', 'aio', 'video', 'hosting',
  'seo', 'local', 'automation', 'ai',
]

// Campaign themes per service — 3 themes each so they rotate
const THEMES: Record<ServiceKey, string[]> = {
  seo: [
    'Why Small Businesses Are Invisible on Google (And How to Fix It)',
    'The 3 Local SEO Moves That Doubled My Client\'s Calls in 90 Days',
    'Stop Paying for Ads — Here\'s What Organic Search Can Do for Your Business',
  ],
  local: [
    'Your Google Business Profile Is Either Working for You or Against You',
    'The Local Marketing Stack Every SMB Should Have in 2025',
    'How to Own Your Zip Code Online Without a Massive Ad Budget',
  ],
  automation: [
    'The Email Sequences That Nurture Leads While You Sleep',
    'How Marketing Automation Turned a 200-Lead List Into $40K in New Business',
    'Stop Losing Leads to Manual Follow-Up — Automate Your Pipeline Today',
  ],
  ai: [
    'AI-Written Content That Sounds Like You (Not a Robot)',
    'How I Use AI to Create a Week\'s Worth of Content in Two Hours',
    'The AI Content Workflow That\'s Changing Small Business Marketing',
  ],
  web: [
    'Your Website Is Losing You Customers — Here\'s the Checklist That Proves It',
    'What a $5K Website Rebuild Did for a Local Law Firm\'s Lead Generation',
    'Mobile-First Is Not Optional: Why 60% of Your Traffic Demands a Better Site',
  ],
  aio: [
    'Is Your Business Showing Up When People Ask AI? It Should Be.',
    'Generative Search Is Here — Here\'s How to Optimize for It Before Your Competitors Do',
    'AIO: The Next SEO Frontier Most SMBs Have Never Heard Of',
  ],
  video: [
    'One Video. Ten Pieces of Content. The Production Strategy That Multiplies ROI',
    'Why YouTube Is the Most Underused Lead Generation Tool for Local Businesses',
    'The 3-Minute Video That Doubled a Client\'s Website Conversion Rate',
  ],
  hosting: [
    'Slow Hosting Is an SEO Tax — Here\'s What It\'s Costing You',
    'Why Certified GoDaddy Pro Hosting Is Different From What You\'re Paying Now',
    'Site Speed, Uptime, and Security — The Three Hosting Metrics That Actually Matter',
  ],
}

function getMonday(year: number, month: number, weekIndex: number): Date {
  const firstDay = new Date(year, month - 1, 1)
  const dayOfWeek = firstDay.getDay()
  const daysToMonday = dayOfWeek === 0 ? 1 : (8 - dayOfWeek) % 7 || 7
  const firstMonday = new Date(year, month - 1, 1 + (daysToMonday === 7 ? 0 : daysToMonday))
  const monday = new Date(firstMonday)
  monday.setDate(firstMonday.getDate() + weekIndex * 7)
  return monday
}

function fmtDate(d: Date): string {
  return d.toISOString().split('T')[0]
}

function uid(): string {
  return Math.random().toString(36).slice(2, 10)
}

function buildVideoScript(theme: string, service: typeof WSP_SERVICES[ServiceKey]): string {
  const lines = [
    `Here\'s something most small businesses don\'t realize:`,
    `${theme}.`,
    `I\'ve spent 15 years doing digital marketing for businesses just like yours.`,
    `And the ones that grow? They focus on ${service.name}.`,
    `We help small and mid-sized businesses get real, measurable results online.`,
    `Visit us at web-search-pros.com and let\'s talk about your growth strategy.`,
  ]
  return lines.join(' ')
}

function buildLinkedInPost(theme: string, service: typeof WSP_SERVICES[ServiceKey], weekNum: number): CampaignPost {
  const body = [
    `${theme}.`,
    ``,
    `I\'ve seen this play out with dozens of clients over 15 years. The businesses that treat ${service.name.toLowerCase()} as a core strategy — not an afterthought — are the ones that grow consistently.`,
    ``,
    `Here\'s what I tell every new client: your competitors are already doing this. The question is whether you want to catch up or get further behind.`,
    ``,
    `If you want to see what ${service.name.toLowerCase()} could do for your business specifically, let\'s talk: ${service.url}${service.anchor}`,
    ``,
    service.hashtags.slice(0, 5).join(' '),
  ]
  return {
    id: uid(),
    platform: 'linkedin',
    contentType: 'post',
    title: theme,
    body: body.join('\n'),
    hashtags: service.hashtags,
    link: `${service.url}${service.anchor}`,
    scheduledDay: 1, // Tuesday
    status: 'draft',
  }
}

function buildInstagramPost(theme: string, service: typeof WSP_SERVICES[ServiceKey]): CampaignPost {
  const body = [
    `${theme} 👇`,
    ``,
    `Most small businesses are leaving money on the table because they\'re not leveraging ${service.name.toLowerCase()}.`,
    ``,
    `I\'ve been in the digital marketing trenches for 15 years. This stuff works when you do it right.`,
    ``,
    `Ready to see results? Link in bio 👆`,
    `${service.url}${service.anchor}`,
    ``,
    service.hashtags.join(' '),
  ]
  return {
    id: uid(),
    platform: 'instagram',
    contentType: 'caption',
    title: `Instagram: ${theme}`,
    body: body.join('\n'),
    hashtags: service.hashtags,
    link: `${service.url}${service.anchor}`,
    scheduledDay: 3, // Thursday
    status: 'draft',
  }
}

function buildFacebookPost(theme: string, service: typeof WSP_SERVICES[ServiceKey]): CampaignPost {
  const body = [
    `${theme}.`,
    ``,
    `Quick question for any small business owners reading this: are you seeing consistent leads from your online presence? If the answer is \'not really,\' ${service.name.toLowerCase()} is almost certainly the missing piece.`,
    ``,
    `I work with small to mid-sized businesses across Wisconsin and beyond. The results speak for themselves.`,
    ``,
    `${service.cta}`,
    `👉 ${service.url}${service.anchor}`,
    ``,
    service.hashtags.slice(0, 4).join(' '),
  ]
  return {
    id: uid(),
    platform: 'facebook',
    contentType: 'post',
    title: `Facebook: ${theme}`,
    body: body.join('\n'),
    hashtags: service.hashtags,
    link: `${service.url}${service.anchor}`,
    scheduledDay: 4, // Friday
    status: 'draft',
  }
}

function buildYouTubePost(theme: string, service: typeof WSP_SERVICES[ServiceKey], script: string): CampaignPost {
  const description = [
    `${theme}`,
    ``,
    `In this video I break down exactly how ${service.name.toLowerCase()} can transform your business results.`,
    ``,
    `15+ years of digital marketing experience working with small and mid-sized businesses across Wisconsin and beyond.`,
    ``,
    `🔗 Learn more: ${service.url}${service.anchor}`,
    `📞 Call us: 414-234-5624`,
    `📧 Email: rudym@web-search-pros.com`,
    ``,
    `CHAPTERS:`,
    `0:00 The Problem`,
    `0:10 What Actually Works`,
    `0:20 Next Steps`,
    ``,
    service.hashtags.join(' '),
  ]
  return {
    id: uid(),
    platform: 'youtube',
    contentType: 'video_script',
    title: theme,
    body: `VIDEO SCRIPT:\n${script}\n\n---\nYOUTUBE DESCRIPTION:\n${description.join('\n')}`,
    hashtags: service.hashtags,
    link: `${service.url}${service.anchor}`,
    scheduledDay: 2, // Wednesday
    status: 'draft',
  }
}

function buildEmailPost(theme: string, service: typeof WSP_SERVICES[ServiceKey], weekNum: number): CampaignPost {
  const body = [
    `SUBJECT: ${theme}`,
    ``,
    `Hi [First Name],`,
    ``,
    `${theme}.`,
    ``,
    `I want to share something I see constantly working with small businesses: the ones that invest in ${service.name.toLowerCase()} consistently outperform their competitors — not because they have bigger budgets, but because they have a better strategy.`,
    ``,
    `Here\'s what I know after 15 years:`,
    ``,
    `• Most SMBs underestimate what ${service.name.toLowerCase()} can do for their bottom line`,
    `• The barrier to getting started is much lower than most people think`,
    `• The businesses that wait are the ones who have to play catch-up`,
    ``,
    `If you want a free 30-minute strategy call to see what this could look like for your specific business, reply to this email or book directly at:`,
    `${service.url}${service.anchor}`,
    ``,
    `To your growth,`,
    `Rudy McCormick`,
    `Web Search Professionals | 414-234-5624`,
  ]
  return {
    id: uid(),
    platform: 'email',
    contentType: 'email_campaign',
    title: `Email: ${theme}`,
    body: body.join('\n'),
    hashtags: [],
    link: `${service.url}${service.anchor}`,
    scheduledDay: 1, // Tuesday
    status: 'draft',
  }
}

export function generateMonthlyCampaign(year: number, month: number): MonthlyCampaign {
  const weeks: WeekCampaign[] = []
  const rotationBase = ((year - 2024) * 12 + month - 1) % SERVICE_ROTATION.length

  for (let w = 0; w < 4; w++) {
    const serviceKey = SERVICE_ROTATION[(rotationBase + w) % SERVICE_ROTATION.length]
    const service = WSP_SERVICES[serviceKey]
    const themeIndex = (Math.floor((year * 12 + month + w) / 3)) % 3
    const theme = THEMES[serviceKey][themeIndex]
    const monday = getMonday(year, month, w)
    const sunday = new Date(monday)
    sunday.setDate(monday.getDate() + 6)
    const script = buildVideoScript(theme, service)
    const posts: CampaignPost[] = [
      buildLinkedInPost(theme, service, w + 1),
      buildInstagramPost(theme, service),
      buildFacebookPost(theme, service),
      buildYouTubePost(theme, service, script),
      buildEmailPost(theme, service, w + 1),
    ]
    weeks.push({
      id: uid(),
      week: w + 1,
      startDate: fmtDate(monday),
      endDate: fmtDate(sunday),
      theme,
      serviceKey,
      serviceUrl: `${service.url}${service.anchor}`,
      hashtags: service.hashtags,
      videoScript: script,
      posts,
      status: 'draft',
      generatedAt: new Date().toISOString(),
    })
  }

  return {
    id: uid(),
    month,
    year,
    weeks,
    generatedAt: new Date().toISOString(),
  }
}