'use client'

export const dynamic = 'force-dynamic'

import { useState } from 'react'
import { generateMonthlyCampaign } from '@/lib/campaign-generator'
import { MonthlyCampaign, WeekCampaign, CampaignPost } from '@/types/campaigns'
import { WSP_SERVICES, ServiceKey } from '@/lib/wsp-data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import {
  Calendar, Zap, Video, Linkedin, Instagram, Facebook,
  Youtube, Mail, FileText, ChevronDown, ChevronUp,
  Check, ExternalLink, Copy, Hash
} from 'lucide-react'

const MONTH_NAMES = ['January','February','March','April','May','June',
  'July','August','September','October','November','December']

const PLATFORM_COLORS: Record<string, string> = {
  linkedin:  'bg-blue-100 text-blue-800 border-blue-200',
  instagram: 'bg-pink-100 text-pink-800 border-pink-200',
  facebook:  'bg-indigo-100 text-indigo-800 border-indigo-200',
  youtube:   'bg-red-100 text-red-800 border-red-200',
  email:     'bg-green-100 text-green-800 border-green-200',
  blog:      'bg-amber-100 text-amber-800 border-amber-200',
}

const PLATFORM_ICONS: Record<string, React.ReactNode> = {
  linkedin:  <Linkedin className='w-3 h-3' />,
  instagram: <Instagram className='w-3 h-3' />,
  facebook:  <Facebook className='w-3 h-3' />,
  youtube:   <Youtube className='w-3 h-3' />,
  email:     <Mail className='w-3 h-3' />,
  blog:      <FileText className='w-3 h-3' />,
}

function PostCard({ post, onApprove, onEdit }: {
  post: CampaignPost
  onApprove: () => void
  onEdit: (body: string) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(post.body)
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(post.body)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className='border border-slate-200 rounded-lg bg-white overflow-hidden'>
      <div className='flex items-center gap-2 px-3 py-2 bg-slate-50 cursor-pointer'
        onClick={() => setExpanded(!expanded)}>
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium border ${PLATFORM_COLORS[post.platform]}`}>
          {PLATFORM_ICONS[post.platform]}
          {post.platform.charAt(0).toUpperCase() + post.platform.slice(1)}
        </span>
        <span className='text-sm text-slate-600 flex-1 truncate'>{post.title}</span>
        {post.status === 'approved' && <Check className='w-4 h-4 text-green-500' />}
        {expanded ? <ChevronUp className='w-4 h-4 text-slate-400' /> : <ChevronDown className='w-4 h-4 text-slate-400' />}
      </div>
      {expanded && (
        <div className='p-3 space-y-3'>
          {editing ? (
            <Textarea value={draft} onChange={e => setDraft(e.target.value)}
              className='text-sm font-mono min-h-[160px]' />
          ) : (
            <pre className='text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed bg-slate-50 p-3 rounded'>
              {post.body}
            </pre>
          )}
          <div className='flex items-center gap-1 flex-wrap'>
            <Hash className='w-3 h-3 text-slate-400' />
            {post.hashtags.slice(0,5).map(h => (
              <span key={h} className='text-xs text-blue-600'>{h}</span>
            ))}
          </div>
          <a href={post.link} target='_blank' rel='noreferrer'
            className='inline-flex items-center gap-1 text-xs text-blue-600 hover:underline'>
            <ExternalLink className='w-3 h-3' /> {post.link}
          </a>
          <div className='flex gap-2 pt-1'>
            {editing ? (
              <Button size='sm' onClick={() => { onEdit(draft); setEditing(false) }}>Save</Button>
            ) : (
              <Button size='sm' variant='outline' onClick={() => setEditing(true)}>Edit</Button>
            )}
            <Button size='sm' variant='outline' onClick={copy}>{copied ? 'Copied!' : 'Copy'}</Button>
            {post.status !== 'approved' && (
              <Button size='sm' className='bg-green-600 hover:bg-green-700 text-white' onClick={onApprove}>
                <Check className='w-3 h-3 mr-1' /> Approve
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function WeekCard({ week, onApprovePost, onEditPost }: {
  week: WeekCampaign
  onApprovePost: (postId: string) => void
  onEditPost: (postId: string, body: string) => void
}) {
  const [showScript, setShowScript] = useState(false)
  const service = WSP_SERVICES[week.serviceKey as ServiceKey]
  const approved = week.posts.filter(p => p.status === 'approved').length
  const serviceColors: Record<string, string> = {
    seo: 'border-l-blue-500', local: 'border-l-green-500',
    automation: 'border-l-purple-500', ai: 'border-l-cyan-500',
    web: 'border-l-orange-500', aio: 'border-l-pink-500',
    video: 'border-l-red-500', hosting: 'border-l-slate-500',
  }
  const color = serviceColors[week.serviceKey] || 'border-l-slate-400'

  return (
    <Card className={`border-l-4 ${color}`}>
      <CardHeader className='pb-3'>
        <div className='flex items-start justify-between gap-3'>
          <div>
            <div className='text-xs text-slate-500 mb-1'>
              Week {week.week} - {week.startDate} -> {week.endDate}
            </div>
            <CardTitle className='text-base leading-snug'>{week.theme}</CardTitle>
            <div className='flex items-center gap-2 mt-2'>
              <Badge variant='outline' className='text-xs'>{service?.name}</Badge>
              <a href={week.serviceUrl} target='_blank' rel='noreferrer'
                className='text-xs text-blue-600 hover:underline flex items-center gap-1'>
                <ExternalLink className='w-3 h-3' /> web-search-pros.com
              </a>
            </div>
          </div>
          <div className='text-right text-xs text-slate-500 shrink-0'>
            <div>{approved}/{week.posts.length} approved</div>
            <div className='mt-1 flex gap-1 flex-wrap justify-end'>
              {week.hashtags.slice(0,3).map(h => (
                <span key={h} className='text-blue-500'>{h}</span>
              ))}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className='space-y-2'>
        <button onClick={() => setShowScript(!showScript)}
          className='w-full text-left text-xs text-slate-500 flex items-center gap-1 hover:text-slate-700'>
          <Video className='w-3 h-3' />
          {showScript ? 'Hide' : 'Show'} 30-sec video script
          {showScript ? <ChevronUp className='w-3 h-3' /> : <ChevronDown className='w-3 h-3' />}
        </button>
        {showScript && (
          <div className='bg-slate-900 text-green-400 text-xs p-3 rounded font-mono leading-relaxed'>
            {week.videoScript}
          </div>
        )}
        <div className='space-y-2 pt-1'>
          {week.posts.map(post => (
            <PostCard key={post.id} post={post}
              onApprove={() => onApprovePost(post.id)}
              onEdit={(body) => onEditPost(post.id, body)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function CampaignsPage() {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [campaign, setCampaign] = useState<MonthlyCampaign | null>(null)
  const [generating, setGenerating] = useState(false)

  const generate = () => {
    setGenerating(true)
    setTimeout(() => {
      setCampaign(generateMonthlyCampaign(year, month))
      setGenerating(false)
    }, 800)
  }

  const approvePost = (weekId: string, postId: string) => {
    if (!campaign) return
    setCampaign({
      ...campaign,
      weeks: campaign.weeks.map(w => w.id === weekId ? {
        ...w,
        posts: w.posts.map(p => p.id === postId ? { ...p, status: 'approved' as const } : p)
      } : w)
    })
  }

  const editPost = (weekId: string, postId: string, body: string) => {
    if (!campaign) return
    setCampaign({
      ...campaign,
      weeks: campaign.weeks.map(w => w.id === weekId ? {
        ...w,
        posts: w.posts.map(p => p.id === postId ? { ...p, body } : p)
      } : w)
    })
  }

  const totalPosts = campaign?.weeks.reduce((a, w) => a + w.posts.length, 0) ?? 0
  const approvedPosts = campaign?.weeks.reduce((a, w) => a + w.posts.filter(p => p.status === 'approved').length, 0) ?? 0

  return (
    <div className='p-6 max-w-4xl mx-auto space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-2xl font-bold text-slate-900 flex items-center gap-2'>
            <Calendar className='w-6 h-6 text-blue-600' /> Monthly Campaign Planner
          </h1>
          <p className='text-slate-500 text-sm mt-1'>
            Generate 4 weekly campaigns with posts, hashtags, video scripts, and links to web-search-pros.com
          </p>
        </div>
        {campaign && (
          <div className='text-right text-sm'>
            <div className='font-semibold text-slate-800'>{approvedPosts}/{totalPosts} posts approved</div>
            <div className='text-slate-500'>{campaign.weeks.length} campaigns ready</div>
          </div>
        )}
      </div>

      <Card>
        <CardContent className='pt-4'>
          <div className='flex items-center gap-3 flex-wrap'>
            <select value={month} onChange={e => setMonth(Number(e.target.value))}
              className='border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white'>
              {MONTH_NAMES.map((name, i) => (
                <option key={i} value={i+1}>{name}</option>
              ))}
            </select>
            <select value={year} onChange={e => setYear(Number(e.target.value))}
              className='border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white'>
              {[2025,2026,2027].map(y => <option key={y} value={y}>{y}</option>)}
            </select>
            <Button onClick={generate} disabled={generating}
              className='bg-blue-600 hover:bg-blue-700 text-white'>
              <Zap className='w-4 h-4 mr-2' />
              {generating ? 'Generating...' : `Generate ${MONTH_NAMES[month-1]} ${year} Campaigns`}
            </Button>
            {campaign && (
              <Button variant='outline' onClick={generate}>Regenerate</Button>
            )}
          </div>
        </CardContent>
      </Card>

      {campaign && (
        <div className='space-y-6'>
          {campaign.weeks.map(week => (
            <WeekCard
              key={week.id}
              week={week}
              onApprovePost={(postId) => approvePost(week.id, postId)}
              onEditPost={(postId, body) => editPost(week.id, postId, body)}
            />
          ))}
        </div>
      )}

      {!campaign && (
        <div className='text-center py-16 text-slate-400'>
          <Calendar className='w-12 h-12 mx-auto mb-3 opacity-30' />
          <p className='text-lg font-medium'>Pick a month and generate your campaigns</p>
          <p className='text-sm mt-1'>4 weekly campaigns - 5 platforms each - your voice - your links</p>
        </div>
      )}
    </div>
  )
}