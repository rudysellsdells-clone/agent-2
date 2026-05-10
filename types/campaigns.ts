export interface WeekCampaign {
  id: string
  week: number           // 1-4
  startDate: string      // ISO date of Monday
  endDate: string        // ISO date of Sunday
  theme: string          // e.g. "Why Local SEO is Make-or-Break for SMBs"
  serviceKey: string     // which WSP service this drives traffic to
  serviceUrl: string
  hashtags: string[]
  videoScript: string    // 30-sec script narrated in Rudy voice
  videoUrl?: string      // filled in after AI generation
  posts: CampaignPost[]
  status: 'draft' | 'approved' | 'published'
  generatedAt: string
}

export interface CampaignPost {
  id: string
  platform: 'linkedin' | 'instagram' | 'facebook' | 'youtube' | 'email' | 'blog'
  contentType: string
  title: string
  body: string
  hashtags: string[]
  link: string
  scheduledDay: number   // 0=Mon, 1=Tue... 6=Sun
  status: 'draft' | 'approved' | 'published'
}

export interface MonthlyCampaign {
  id: string
  month: number
  year: number
  weeks: WeekCampaign[]
  generatedAt: string
}
