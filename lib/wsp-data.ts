
// WSP service pages and hashtag sets - baked from web-search-pros.com
export const WSP_SERVICES = {
  seo: {
    name: 'Search Engine Optimization',
    url: 'https://web-search-pros.com',
    anchor: '#seo',
    hashtags: ['#SEO', '#LocalSEO', '#GoogleRanking', '#SmallBusinessSEO', '#SearchEngineOptimization', '#DigitalMarketing', '#WebSearchPros'],
    cta: 'Want to rank higher on Google? Let\'s talk.',
  },
  local: {
    name: 'Local Business Marketing',
    url: 'https://web-search-pros.com',
    anchor: '#local',
    hashtags: ['#LocalMarketing', '#LocalBusiness', '#GoogleMyBusiness', '#LocalSEO', '#SmallBusiness', '#NearMe', '#WebSearchPros'],
    cta: 'Ready to dominate your local market? Let\'s build your strategy.',
  },
  automation: {
    name: 'Marketing Automation',
    url: 'https://web-search-pros.com/marketing-automation/',
    anchor: '',
    hashtags: ['#MarketingAutomation', '#EmailMarketing', '#HubSpot', '#Marketo', '#DigitalMarketing', '#LeadNurturing', '#WebSearchPros'],
    cta: 'Stop doing manually what can run on autopilot. Let\'s automate.',
  },
  ai: {
    name: 'AI-Driven Content Creation',
    url: 'https://web-search-pros.com',
    anchor: '#ai-content',
    hashtags: ['#AIMarketing', '#ContentMarketing', '#AIContent', '#ContentCreation', '#DigitalMarketing', '#ArtificialIntelligence', '#WebSearchPros'],
    cta: 'Create better content in half the time. See how AI changes the game.',
  },
  web: {
    name: 'WordPress Website Development',
    url: 'https://web-search-pros.com',
    anchor: '#wordpress',
    hashtags: ['#WordPress', '#WebDesign', '#WebDevelopment', '#SmallBusinessWebsite', '#MobileOptimized', '#SEOWebsite', '#WebSearchPros'],
    cta: 'Your website should work as hard as you do. Let\'s build it right.',
  },
  aio: {
    name: 'AIO — AI Search Optimization',
    url: 'https://web-search-pros.com',
    anchor: '#aio',
    hashtags: ['#AIO', '#AISearch', '#ChatGPTSEO', '#AIOptimization', '#GenerativeSearch', '#DigitalMarketing', '#WebSearchPros'],
    cta: 'Is your business showing up in AI search results? It should be.',
  },
  video: {
    name: 'Video Production',
    url: 'https://web-search-pros.com',
    anchor: '#video',
    hashtags: ['#VideoMarketing', '#VideoProduction', '#ContentMarketing', '#YouTube', '#SmallBusinessVideo', '#VideoSEO', '#WebSearchPros'],
    cta: 'One video. 10 pieces of content. Let\'s put your story on screen.',
  },
  hosting: {
    name: 'Website Hosting',
    url: 'https://web-search-pros.com',
    anchor: '#hosting',
    hashtags: ['#WebHosting', '#GoDaddyPro', '#WebsiteHosting', '#SmallBusiness', '#ManagedHosting', '#WordPress', '#WebSearchPros'],
    cta: 'Certified GoDaddy Pro Agency — better hosting at a fraction of the cost.',
  },
} as const

export type ServiceKey = keyof typeof WSP_SERVICES
