"use client"

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Lock, 
  Eye, 
  EyeOff,
  RefreshCw,
  X,
  DollarSign,
  Shield,
  Users,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Zap,
  TrendingUp,
  Building2,
  UserCheck,
  Ban,
  Database,
  Fingerprint,
  Mail,
  MessageSquare,
  Send,
  Search,
  LayoutDashboard
} from 'lucide-react'

interface CorporateAdminDashboardProps {
  onClose?: () => void
}

// Hardcoded Access Password
const ADMIN_PASSWORD = "bungee26"

type ActivityType = 'business' | 'bungee'
type ActivityStatus = 'Campaign Created' | 'Referral Pending' | 'AI Vetted' | 'Escrow Cleared' | 'Processing' | 'Payout Sent'

interface ActivityItem {
  id: number
  type: ActivityType
  target: string
  detail: string
  volume: string
  allocation?: string
  time: string
  status: ActivityStatus
}

interface FlaggedItem {
  id: number
  accountName: string
  accountType: 'business' | 'bungee'
  flagReason: string
  severity: 'high' | 'medium' | 'low'
  timestamp: string
  trustScore?: number
}

interface LedgerContact {
  id: number
  name: string
  email: string
  phone: string
  network: string
  source: string
  city: string
  industry: string
  converted: boolean
  lastActive: string
  joinedDate: string
  referrals: number
  lifetimeValue: number
}

// The Cloud Vault — unified identity ledger across all onboarded networks
const LEDGER_CONTACTS: LedgerContact[] = [
  { id: 1, name: 'Robert Anderson', email: 'r.anderson@gmail.com', phone: '+1 (415) 555-0142', network: 'ABC Company', source: 'Salesforce CRM', city: 'San Francisco, CA', industry: 'HVAC', converted: false, lastActive: '3 days ago', joinedDate: 'Jan 12, 2026', referrals: 0, lifetimeValue: 0 },
  { id: 2, name: 'Maria Garcia', email: 'maria.g@outlook.com', phone: '+1 (312) 555-0198', network: 'Elite Pest Control', source: 'HubSpot', city: 'Chicago, IL', industry: 'Pest Control', converted: true, lastActive: '1 hour ago', joinedDate: 'Feb 03, 2026', referrals: 14, lifetimeValue: 2340 },
  { id: 3, name: 'James Wilson', email: 'jwilson@yahoo.com', phone: '+1 (206) 555-0177', network: 'Paramount Remodeling', source: 'LinkedIn Import', city: 'Seattle, WA', industry: 'Remodeling', converted: false, lastActive: '1 week ago', joinedDate: 'Dec 28, 2025', referrals: 0, lifetimeValue: 0 },
  { id: 4, name: 'Patricia Moore', email: 'p.moore@gmail.com', phone: '+1 (702) 555-0163', network: 'Sunshine Plumbing', source: 'CSV Upload', city: 'Las Vegas, NV', industry: 'Plumbing', converted: false, lastActive: '5 days ago', joinedDate: 'Jan 22, 2026', referrals: 0, lifetimeValue: 0 },
  { id: 5, name: 'Michael Taylor', email: 'm.taylor@icloud.com', phone: '+1 (305) 555-0119', network: 'First Coast HVAC', source: 'Salesforce CRM', city: 'Miami, FL', industry: 'HVAC', converted: true, lastActive: '2 hours ago', joinedDate: 'Nov 15, 2025', referrals: 22, lifetimeValue: 4180 },
  { id: 6, name: 'Jennifer Thomas', email: 'jen.thomas@gmail.com', phone: '+1 (617) 555-0155', network: 'ABC Company', source: 'Google Contacts', city: 'Boston, MA', industry: 'HVAC', converted: false, lastActive: '12 hours ago', joinedDate: 'Feb 10, 2026', referrals: 0, lifetimeValue: 0 },
  { id: 7, name: 'William Jackson', email: 'wjackson@proton.me', phone: '+1 (503) 555-0188', network: 'Elite Pest Control', source: 'HubSpot', city: 'Portland, OR', industry: 'Pest Control', converted: false, lastActive: '4 days ago', joinedDate: 'Jan 05, 2026', referrals: 0, lifetimeValue: 0 },
  { id: 8, name: 'Linda Martinez', email: 'linda.m@gmail.com', phone: '+1 (480) 555-0134', network: 'Paramount Remodeling', source: 'LinkedIn Import', city: 'Phoenix, AZ', industry: 'Remodeling', converted: true, lastActive: '30 min ago', joinedDate: 'Oct 30, 2025', referrals: 31, lifetimeValue: 6720 },
  { id: 9, name: 'David White', email: 'dwhite@outlook.com', phone: '+1 (858) 555-0171', network: 'Sunshine Plumbing', source: 'CSV Upload', city: 'San Diego, CA', industry: 'Plumbing', converted: false, lastActive: '2 weeks ago', joinedDate: 'Dec 12, 2025', referrals: 0, lifetimeValue: 0 },
  { id: 10, name: 'Barbara Harris', email: 'b.harris@gmail.com', phone: '+1 (612) 555-0146', network: 'First Coast HVAC', source: 'Google Contacts', city: 'Minneapolis, MN', industry: 'HVAC', converted: false, lastActive: '6 days ago', joinedDate: 'Jan 18, 2026', referrals: 0, lifetimeValue: 0 },
  { id: 11, name: 'Richard Clark', email: 'rclark@yahoo.com', phone: '+1 (720) 555-0192', network: 'ABC Company', source: 'Salesforce CRM', city: 'Denver, CO', industry: 'Roofing', converted: false, lastActive: '3 hours ago', joinedDate: 'Feb 08, 2026', referrals: 0, lifetimeValue: 0 },
  { id: 12, name: 'Susan Lewis', email: 'susan.lewis@icloud.com', phone: '+1 (404) 555-0128', network: 'Elite Pest Control', source: 'HubSpot', city: 'Atlanta, GA', industry: 'Pest Control', converted: true, lastActive: '45 min ago', joinedDate: 'Nov 02, 2025', referrals: 18, lifetimeValue: 3560 },
  { id: 13, name: 'Thomas Walker', email: 't.walker@gmail.com', phone: '+1 (214) 555-0210', network: 'Lone Star Roofing', source: 'Salesforce CRM', city: 'Dallas, TX', industry: 'Roofing', converted: true, lastActive: '5 hours ago', joinedDate: 'Sep 20, 2025', referrals: 27, lifetimeValue: 5210 },
  { id: 14, name: 'Nancy Young', email: 'nancy.young@outlook.com', phone: '+1 (615) 555-0233', network: 'Music City Electric', source: 'CSV Upload', city: 'Nashville, TN', industry: 'Electrical', converted: false, lastActive: '1 day ago', joinedDate: 'Jan 30, 2026', referrals: 0, lifetimeValue: 0 },
  { id: 15, name: 'Christopher King', email: 'c.king@icloud.com', phone: '+1 (503) 555-0244', network: 'Rose City Plumbing', source: 'HubSpot', city: 'Portland, OR', industry: 'Plumbing', converted: true, lastActive: '20 min ago', joinedDate: 'Oct 11, 2025', referrals: 12, lifetimeValue: 1980 },
]

interface PartyStat {
  label: string
  value: string
}

interface PartyLogEntry {
  detail: string
  volume: string
  time: string
  status: ActivityStatus
}

interface PartyProfile {
  type: ActivityType
  location: string
  joined: string
  industry?: string
  trustScore: number
  stats: PartyStat[]
  log: PartyLogEntry[]
}

// Per-party dossiers surfaced when an entity is opened in the Command Center
const PARTY_PROFILES: Record<string, PartyProfile> = {
  'ABC Company': {
    type: 'business', location: 'Boston, MA', joined: 'Jan 2026', industry: 'HVAC', trustScore: 92,
    stats: [
      { label: 'Bounties Posted', value: '18' },
      { label: 'Total Spend', value: '$4,280' },
      { label: 'In Escrow', value: '$620' },
      { label: 'Leads Won', value: '11' },
    ],
    log: [
      { detail: '$100 Bounty Posted for HVAC Lead', volume: '$100.00', time: 'Just Now', status: 'Campaign Created' },
      { detail: 'Escrow funded for winter maintenance campaign', volume: '$300.00', time: '2 days ago', status: 'Escrow Cleared' },
      { detail: 'Lead converted — payout released to Bungee', volume: '$120.00', time: '4 days ago', status: 'Payout Sent' },
      { detail: '$250 Bounty Posted for install referral', volume: '$250.00', time: '1 week ago', status: 'Campaign Created' },
    ],
  },
  'Elite Pest Control': {
    type: 'business', location: 'Chicago, IL', joined: 'Feb 2026', industry: 'Pest Control', trustScore: 88,
    stats: [
      { label: 'Bounties Posted', value: '24' },
      { label: 'Total Spend', value: '$6,150' },
      { label: 'In Escrow', value: '$900' },
      { label: 'Leads Won', value: '16' },
    ],
    log: [
      { detail: '$250 Bounty for Emergency Service Lead', volume: '$250.00', time: '8 mins ago', status: 'Campaign Created' },
      { detail: 'AI validation passed for termite referral', volume: '$180.00', time: '1 day ago', status: 'AI Vetted' },
      { detail: 'Escrow released after job completion', volume: '$220.00', time: '3 days ago', status: 'Escrow Cleared' },
    ],
  },
  'Paramount Remodeling': {
    type: 'business', location: 'Phoenix, AZ', joined: 'Oct 2025', industry: 'Remodeling', trustScore: 95,
    stats: [
      { label: 'Bounties Posted', value: '31' },
      { label: 'Total Spend', value: '$11,400' },
      { label: 'In Escrow', value: '$1,600' },
      { label: 'Leads Won', value: '27' },
    ],
    log: [
      { detail: 'Escrow released after job completion', volume: '$400.00', time: '32 mins ago', status: 'Escrow Cleared' },
      { detail: '$500 Bounty Posted for kitchen remodel', volume: '$500.00', time: '2 days ago', status: 'Campaign Created' },
      { detail: 'Referral converted — payout released', volume: '$375.00', time: '5 days ago', status: 'Payout Sent' },
    ],
  },
  'Sunshine Plumbing': {
    type: 'business', location: 'Las Vegas, NV', joined: 'Jan 2026', industry: 'Plumbing', trustScore: 84,
    stats: [
      { label: 'Bounties Posted', value: '9' },
      { label: 'Total Spend', value: '$1,975' },
      { label: 'In Escrow', value: '$175' },
      { label: 'Leads Won', value: '5' },
    ],
    log: [
      { detail: '$175 Bounty Posted for Plumbing Lead', volume: '$175.00', time: '1.5 hours ago', status: 'Campaign Created' },
      { detail: 'Lead under AI integrity review', volume: '$175.00', time: '1.5 hours ago', status: 'Processing' },
    ],
  },
  'First Coast HVAC': {
    type: 'business', location: 'Miami, FL', joined: 'Nov 2025', industry: 'HVAC', trustScore: 90,
    stats: [
      { label: 'Bounties Posted', value: '21' },
      { label: 'Total Spend', value: '$7,830' },
      { label: 'In Escrow', value: '$0' },
      { label: 'Leads Won', value: '19' },
    ],
    log: [
      { detail: 'Campaign funds cleared from escrow', volume: '$361.00', time: '3 hours ago', status: 'Escrow Cleared' },
      { detail: 'AI validation passed for AC install lead', volume: '$240.00', time: '2 days ago', status: 'AI Vetted' },
      { detail: 'Payout released to referring Bungee', volume: '$180.00', time: '6 days ago', status: 'Payout Sent' },
    ],
  },
  'Jim V.': {
    type: 'bungee', location: 'Austin, TX', joined: 'Aug 2025', trustScore: 96,
    stats: [
      { label: 'Referrals', value: '42' },
      { label: 'Total Earnings', value: '$3,150' },
      { label: 'Conversion', value: '68%' },
      { label: 'Pending', value: '$75' },
    ],
    log: [
      { detail: 'Referral submitted -> Payout Allocation', volume: '$75.00', time: '2 mins ago', status: 'Referral Pending' },
      { detail: 'Referral converted for HVAC merchant', volume: '$90.00', time: '3 days ago', status: 'Payout Sent' },
      { detail: 'AI validation passed for plumbing lead', volume: '$60.00', time: '1 week ago', status: 'AI Vetted' },
    ],
  },
  'Sarah K.': {
    type: 'bungee', location: 'Denver, CO', joined: 'Sep 2025', trustScore: 93,
    stats: [
      { label: 'Referrals', value: '35' },
      { label: 'Total Earnings', value: '$2,890' },
      { label: 'Conversion', value: '71%' },
      { label: 'Pending', value: '$112.50' },
    ],
    log: [
      { detail: 'AI validation passed for roofing referral', volume: '$150.00', time: '15 mins ago', status: 'AI Vetted' },
      { detail: 'Payout processed via Stripe Connect', volume: '$95.00', time: '4 days ago', status: 'Payout Sent' },
    ],
  },
  'David L.': {
    type: 'bungee', location: 'Seattle, WA', joined: 'Jul 2025', trustScore: 91,
    stats: [
      { label: 'Referrals', value: '58' },
      { label: 'Total Earnings', value: '$4,620' },
      { label: 'Conversion', value: '74%' },
      { label: 'Pending', value: '$0' },
    ],
    log: [
      { detail: 'Payout processed via Stripe Connect', volume: '$120.00', time: '1 hour ago', status: 'Payout Sent' },
      { detail: 'Referral converted for remodeling merchant', volume: '$210.00', time: '2 days ago', status: 'Payout Sent' },
      { detail: 'AI validation passed for HVAC lead', volume: '$85.00', time: '5 days ago', status: 'AI Vetted' },
    ],
  },
  'Jennifer M.': {
    type: 'bungee', location: 'Portland, OR', joined: 'Dec 2025', trustScore: 79,
    stats: [
      { label: 'Referrals', value: '17' },
      { label: 'Total Earnings', value: '$1,240' },
      { label: 'Conversion', value: '52%' },
      { label: 'Pending', value: '$200' },
    ],
    log: [
      { detail: 'Referral under AI integrity review', volume: '$200.00', time: '2 hours ago', status: 'Processing' },
      { detail: 'Referral converted for pest control merchant', volume: '$70.00', time: '1 week ago', status: 'Payout Sent' },
    ],
  },
  'Michael S.': {
    type: 'bungee', location: 'Nashville, TN', joined: 'Oct 2025', trustScore: 89,
    stats: [
      { label: 'Referrals', value: '29' },
      { label: 'Total Earnings', value: '$2,110' },
      { label: 'Conversion', value: '66%' },
      { label: 'Pending', value: '$63.75' },
    ],
    log: [
      { detail: 'Successful referral conversion recorded', volume: '$85.00', time: '4 hours ago', status: 'AI Vetted' },
      { detail: 'Payout processed via Stripe Connect', volume: '$110.00', time: '3 days ago', status: 'Payout Sent' },
    ],
  },
}

export default function CorporateAdminDashboard({ onClose }: CorporateAdminDashboardProps) {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [passwordInput, setPasswordInput] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<'all' | 'business' | 'bungee'>('all')
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Opened merchant / bungee party dossier
  const [openParty, setOpenParty] = useState<{ name: string; type: ActivityType } | null>(null)

  // Top-level section navigation
  const [section, setSection] = useState<'command' | 'ledger'>('command')

  // Identity Ledger (Cloud Vault) + Blitz Campaign state
  const [contactSearch, setContactSearch] = useState('')
  const [contactFilter, setContactFilter] = useState<'all' | 'converted' | 'unconverted'>('all')
  const [cityFilter, setCityFilter] = useState('all')
  const [industryFilter, setIndustryFilter] = useState('all')
  const [sortBy, setSortBy] = useState<'name' | 'city' | 'industry' | 'referrals' | 'value'>('name')
  const [openContact, setOpenContact] = useState<LedgerContact | null>(null)
  const [selectedContacts, setSelectedContacts] = useState<number[]>([])
  const [blitzOpen, setBlitzOpen] = useState(false)
  const [blitzChannel, setBlitzChannel] = useState<'email' | 'sms'>('email')
  const [blitzSubject, setBlitzSubject] = useState('')
  const [blitzMessage, setBlitzMessage] = useState('')
  const [blitzSent, setBlitzSent] = useState(false)

  // Global Metrics State
  const [metrics, setMetrics] = useState({
    activeMarketplaceVolume: 847520,
    stripeEscrowBalance: 234180,
    corporateRevenue: 61295,
    totalActiveNodes: 1882
  })

  // Live Cross-Ecosystem Stream - Global Network Pulse
  const [activities] = useState<ActivityItem[]>([
    { id: 1, type: 'business', target: 'ABC Company', detail: '$100 Bounty Posted for HVAC Lead', volume: '$100.00', time: 'Just Now', status: 'Campaign Created' },
    { id: 2, type: 'bungee', target: 'Jim V.', detail: 'Referral submitted -> Payout Allocation', volume: '$75.00', allocation: '$75 Bungee / $25 Corporate', time: '2 mins ago', status: 'Referral Pending' },
    { id: 3, type: 'business', target: 'Elite Pest Control', detail: '$250 Bounty for Emergency Service Lead', volume: '$250.00', time: '8 mins ago', status: 'Campaign Created' },
    { id: 4, type: 'bungee', target: 'Sarah K.', detail: 'AI validation passed for roofing referral', volume: '$150.00', allocation: '$112.50 Bungee / $37.50 Corporate', time: '15 mins ago', status: 'AI Vetted' },
    { id: 5, type: 'business', target: 'Paramount Remodeling', detail: 'Escrow released after job completion', volume: '$400.00', time: '32 mins ago', status: 'Escrow Cleared' },
    { id: 6, type: 'bungee', target: 'David L.', detail: 'Payout processed via Stripe Connect', volume: '$120.00', allocation: '$90 Bungee / $30 Corporate', time: '1 hour ago', status: 'Payout Sent' },
    { id: 7, type: 'business', target: 'Sunshine Plumbing', detail: '$175 Bounty Posted for Plumbing Lead', volume: '$175.00', time: '1.5 hours ago', status: 'Campaign Created' },
    { id: 8, type: 'bungee', target: 'Jennifer M.', detail: 'Referral under AI integrity review', volume: '$200.00', allocation: 'Pending Verification', time: '2 hours ago', status: 'Processing' },
    { id: 9, type: 'business', target: 'First Coast HVAC', detail: 'Campaign funds cleared from escrow', volume: '$361.00', time: '3 hours ago', status: 'Escrow Cleared' },
    { id: 10, type: 'bungee', target: 'Michael S.', detail: 'Successful referral conversion recorded', volume: '$85.00', allocation: '$63.75 Bungee / $21.25 Corporate', time: '4 hours ago', status: 'AI Vetted' },
  ])

  // AI Integrity & Fraud Control Queue
  const [flaggedItems, setFlaggedItems] = useState<FlaggedItem[]>([
    { id: 1, accountName: 'suspicious_user_42', accountType: 'bungee', flagReason: 'Duplicate cell number check triggered - matched 3 existing accounts', severity: 'high', timestamp: '5 mins ago', trustScore: 12 },
    { id: 2, accountName: 'QuickFix Contractors', accountType: 'business', flagReason: 'Unusual bounty velocity - 15 campaigns in 2 hours', severity: 'medium', timestamp: '18 mins ago', trustScore: 45 },
    { id: 3, accountName: 'john_referrer', accountType: 'bungee', flagReason: 'Low Referral Trust Score warning - multiple rejected leads', severity: 'medium', timestamp: '45 mins ago', trustScore: 28 },
    { id: 4, accountName: 'ghost_leads_llc', accountType: 'business', flagReason: 'Payment method flagged by Stripe fraud detection', severity: 'high', timestamp: '1 hour ago', trustScore: 8 },
    { id: 5, accountName: 'rapid_ref_mike', accountType: 'bungee', flagReason: 'Referral pattern anomaly - same customer submitted to 5 businesses', severity: 'medium', timestamp: '2 hours ago', trustScore: 35 },
  ])

  // Simulate real-time metric updates
  useEffect(() => {
    if (!isAuthenticated) return
    
    const interval = setInterval(() => {
      setMetrics(prev => ({
        activeMarketplaceVolume: prev.activeMarketplaceVolume + Math.floor(Math.random() * 500) - 200,
        stripeEscrowBalance: prev.stripeEscrowBalance + Math.floor(Math.random() * 300) - 100,
        corporateRevenue: prev.corporateRevenue + Math.floor(Math.random() * 50),
        totalActiveNodes: prev.totalActiveNodes + Math.floor(Math.random() * 3) - 1
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [isAuthenticated])

  // Handle password validation
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setError('')
    } else {
      setError('Unauthorized access code.')
    }
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }

  const handleApproveOverride = (id: number) => {
    setFlaggedItems(prev => prev.filter(item => item.id !== id))
  }

  const handleDeplatform = (id: number) => {
    setFlaggedItems(prev => prev.filter(item => item.id !== id))
  }

  const filteredActivities = activities.filter(act => {
    if (filter === 'all') return true
    return act.type === filter
  })

  const getPartyProfile = (name: string, type: ActivityType): PartyProfile => {
    if (PARTY_PROFILES[name]) return PARTY_PROFILES[name]
    // Fallback dossier built from live activity stream for any unlisted party
    const own = activities.filter((a) => a.target === name)
    return {
      type,
      location: 'Unknown',
      joined: '—',
      trustScore: 80,
      stats:
        type === 'business'
          ? [
              { label: 'Bounties Posted', value: String(own.length) },
              { label: 'Total Spend', value: '—' },
              { label: 'In Escrow', value: '—' },
              { label: 'Leads Won', value: '—' },
            ]
          : [
              { label: 'Referrals', value: String(own.length) },
              { label: 'Total Earnings', value: '—' },
              { label: 'Conversion', value: '—' },
              { label: 'Pending', value: '—' },
            ],
      log: own.map((a) => ({ detail: a.detail, volume: a.volume, time: a.time, status: a.status })),
    }
  }

  const cityOptions = Array.from(new Set(LEDGER_CONTACTS.map((c) => c.city))).sort()
  const industryOptions = Array.from(new Set(LEDGER_CONTACTS.map((c) => c.industry))).sort()

  const filteredContacts = LEDGER_CONTACTS.filter((c) => {
    const q = contactSearch.toLowerCase()
    const matchesSearch =
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.network.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.industry.toLowerCase().includes(q)
    const matchesFilter =
      contactFilter === 'all' ||
      (contactFilter === 'converted' && c.converted) ||
      (contactFilter === 'unconverted' && !c.converted)
    const matchesCity = cityFilter === 'all' || c.city === cityFilter
    const matchesIndustry = industryFilter === 'all' || c.industry === industryFilter
    return matchesSearch && matchesFilter && matchesCity && matchesIndustry
  }).sort((a, b) => {
    switch (sortBy) {
      case 'city':
        return a.city.localeCompare(b.city)
      case 'industry':
        return a.industry.localeCompare(b.industry)
      case 'referrals':
        return b.referrals - a.referrals
      case 'value':
        return b.lifetimeValue - a.lifetimeValue
      default:
        return a.name.localeCompare(b.name)
    }
  })

  const totalContacts = LEDGER_CONTACTS.length
  const convertedContacts = LEDGER_CONTACTS.filter((c) => c.converted).length
  const conversionRate = Math.round((convertedContacts / totalContacts) * 100)

  const toggleContact = (id: number) => {
    setSelectedContacts((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  const toggleAllContacts = () => {
    setSelectedContacts((prev) =>
      prev.length === filteredContacts.length ? [] : filteredContacts.map((c) => c.id)
    )
  }

  const launchBlitz = () => {
    setBlitzSent(true)
    setTimeout(() => {
      setBlitzOpen(false)
      setBlitzSent(false)
      setBlitzSubject('')
      setBlitzMessage('')
      setSelectedContacts([])
    }, 1600)
  }

  const getStatusBadge = (status: ActivityStatus) => {
    const configs: Record<ActivityStatus, { bg: string; text: string; border: string }> = {
      'Campaign Created': { bg: 'rgba(59, 130, 246, 0.15)', text: '#3B82F6', border: 'rgba(59, 130, 246, 0.3)' },
      'Referral Pending': { bg: 'rgba(251, 191, 36, 0.15)', text: '#FBB024', border: 'rgba(251, 191, 36, 0.3)' },
      'AI Vetted': { bg: 'rgba(16, 185, 129, 0.15)', text: '#10B981', border: 'rgba(16, 185, 129, 0.3)' },
      'Escrow Cleared': { bg: 'rgba(139, 92, 246, 0.15)', text: '#8B5CF6', border: 'rgba(139, 92, 246, 0.3)' },
      'Processing': { bg: 'rgba(251, 191, 36, 0.15)', text: '#FBB024', border: 'rgba(251, 191, 36, 0.3)' },
      'Payout Sent': { bg: 'rgba(16, 185, 129, 0.15)', text: '#10B981', border: 'rgba(16, 185, 129, 0.3)' },
    }
    return configs[status] || configs['Processing']
  }

  const getSeverityColor = (severity: 'high' | 'medium' | 'low') => {
    switch (severity) {
      case 'high': return { bg: 'rgba(239, 68, 68, 0.15)', text: '#EF4444', border: 'rgba(239, 68, 68, 0.3)' }
      case 'medium': return { bg: 'rgba(251, 191, 36, 0.15)', text: '#FBB024', border: 'rgba(251, 191, 36, 0.3)' }
      case 'low': return { bg: 'rgba(59, 130, 246, 0.15)', text: '#3B82F6', border: 'rgba(59, 130, 246, 0.3)' }
    }
  }

  const handleClose = () => {
    if (onClose) {
      onClose()
    } else {
      router.push('/')
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount)
  }

  // --- GATED SECURITY SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative" style={{ backgroundColor: '#0A0A0A', fontFamily: '"Inter", "Montserrat", sans-serif' }}>
        {/* Exit Button - Top Left */}
        <button
          onClick={handleClose}
          className="absolute top-4 left-4 p-2.5 rounded-full hover:bg-gray-800 transition-colors border border-gray-700"
          style={{ backgroundColor: '#1A1A1A' }}
        >
          <X className="size-5" style={{ color: '#888888' }} />
        </button>
        
        <div 
          className="w-full max-w-md text-center p-12 rounded-2xl"
          style={{ 
            backgroundColor: '#111111', 
            border: '1px solid #222222',
            boxShadow: '0 25px 50px rgba(0,0,0,0.6)'
          }}
        >
          <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)', border: '1px solid rgba(255, 107, 0, 0.2)' }}>
            <Shield className="size-8" style={{ color: '#FF6B00' }} />
          </div>
          <h2 className="text-3xl font-black mb-1 tracking-wide" style={{ color: '#FF6B00' }}>EYE IN THE SKY</h2>
          <p className="text-xs uppercase tracking-widest mb-8" style={{ color: '#666666' }}>Master Admin Control Panel</p>
          
          <form onSubmit={handleLogin}>
            <div className="relative mb-5">
              <input 
                type={showPassword ? "text" : "password"}
                placeholder="ENTER SECURE PASSCODE" 
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-4 rounded-lg text-center text-base outline-none"
                style={{ 
                  backgroundColor: '#0A0A0A', 
                  border: '1px solid #2A2A2A',
                  color: '#FFFFFF',
                  letterSpacing: '3px'
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
                style={{ color: '#666666' }}
              >
                {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              </button>
            </div>
            
            {error && (
              <p className="text-sm font-bold mb-5" style={{ color: '#FF3333' }}>{error}</p>
            )}
            
            <button 
              type="submit" 
              className="w-full py-4 rounded-lg text-base font-bold uppercase tracking-wide transition-opacity hover:opacity-90"
              style={{ 
                backgroundColor: '#FF6B00', 
                color: '#FFFFFF',
                border: 'none'
              }}
            >
              Verify Authorization
            </button>
          </form>
        </div>
      </div>
    )
  }

  // --- PREMIUM CORPORATE CONTROL PANEL ---
  return (
    <div className="min-h-screen p-4 lg:p-8" style={{ backgroundColor: '#0A0A0A', fontFamily: '"Inter", "Montserrat", sans-serif' }}>
      
      {/* Dynamic Upper Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-6 mb-8" style={{ borderBottom: '1px solid #1A1A1A' }}>
        <div>
          <h1 className="text-2xl lg:text-3xl font-black m-0 tracking-tight text-white">
            Eye in the Sky <span className="text-base lg:text-lg font-medium ml-2 lg:ml-3" style={{ color: '#FF6B00' }}>— Master Admin Control</span>
          </h1>
          <p className="text-sm font-medium mt-2" style={{ color: '#666666' }}>Global Real-Time Activity Control & Ecosystem Health</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleRefresh}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide cursor-pointer transition-colors hover:bg-[#1A1A1A]"
            style={{ 
              backgroundColor: '#111111', 
              border: '1px solid #222222',
              color: '#888888'
            }}
          >
            <RefreshCw className={`size-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button 
            onClick={() => setIsAuthenticated(false)} 
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide cursor-pointer transition-colors hover:bg-[#1A1A1A]"
            style={{ 
              backgroundColor: '#111111', 
              border: '1px solid #222222',
              color: '#888888'
            }}
          >
            <Lock className="size-3.5" />
            Lock
          </button>
          <button 
            onClick={handleClose} 
            className="p-2.5 rounded-lg cursor-pointer transition-colors hover:bg-red-500/20"
            style={{ 
              backgroundColor: '#111111', 
              border: '1px solid #222222',
            }}
            title="Exit Dashboard"
          >
            <X className="size-4" style={{ color: '#888888' }} />
          </button>
        </div>
      </div>

      {/* === SECTION TABS === */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSection('command')}
          className="flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-bold uppercase tracking-wide cursor-pointer transition-colors"
          style={{
            backgroundColor: section === 'command' ? '#FF6B00' : '#111111',
            color: section === 'command' ? '#FFFFFF' : '#888888',
            border: section === 'command' ? 'none' : '1px solid #222222',
          }}
        >
          <LayoutDashboard className="size-4" />
          Command Center
        </button>
        <button
          onClick={() => setSection('ledger')}
          className="flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-bold uppercase tracking-wide cursor-pointer transition-colors"
          style={{
            backgroundColor: section === 'ledger' ? '#FF6B00' : '#111111',
            color: section === 'ledger' ? '#FFFFFF' : '#888888',
            border: section === 'ledger' ? 'none' : '1px solid #222222',
          }}
        >
          <Database className="size-4" />
          Identity Ledger
        </button>
      </div>

      {section === 'command' && (
      <>
      {/* === GLOBAL METRICS SUMMARY ROW === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Active Marketplace Volume */}
        <div 
          className="p-6 rounded-xl relative overflow-hidden"
          style={{ 
            backgroundColor: '#111111', 
            border: '1px solid #1A1A1A',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}
        >
          <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #3B82F6, #60A5FA)' }} />
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}>
              <Activity className="size-5" style={{ color: '#3B82F6' }} />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: '#666666' }}>Active Marketplace Volume</p>
          </div>
          <p className="text-3xl font-black text-white">{formatCurrency(metrics.activeMarketplaceVolume)}</p>
          <p className="text-xs mt-2" style={{ color: '#444444' }}>Floating in active campaigns</p>
        </div>

        {/* Stripe Escrow Balance */}
        <div 
          className="p-6 rounded-xl relative overflow-hidden"
          style={{ 
            backgroundColor: '#111111', 
            border: '1px solid #1A1A1A',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}
        >
          <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #8B5CF6, #A78BFA)' }} />
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)' }}>
              <Shield className="size-5" style={{ color: '#8B5CF6' }} />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: '#666666' }}>Stripe Escrow Balance</p>
          </div>
          <p className="text-3xl font-black text-white">{formatCurrency(metrics.stripeEscrowBalance)}</p>
          <p className="text-xs mt-2" style={{ color: '#444444' }}>Held in transit pre-payout</p>
        </div>

        {/* Bungee Corporate Revenue (25%) */}
        <div 
          className="p-6 rounded-xl relative overflow-hidden"
          style={{ 
            backgroundColor: '#111111', 
            border: '1px solid #1A1A1A',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}
        >
          <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #FF6B00, #FF8C00)' }} />
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)' }}>
              <TrendingUp className="size-5" style={{ color: '#FF6B00' }} />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: '#666666' }}>Corporate Revenue (25%)</p>
          </div>
          <p className="text-3xl font-black" style={{ color: '#FF6B00' }}>{formatCurrency(metrics.corporateRevenue)}</p>
          <p className="text-xs mt-2" style={{ color: '#444444' }}>Platform take-rate earnings</p>
        </div>

        {/* Total Active Nodes */}
        <div 
          className="p-6 rounded-xl relative overflow-hidden"
          style={{ 
            backgroundColor: '#111111', 
            border: '1px solid #1A1A1A',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}
        >
          <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #10B981, #34D399)' }} />
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
              <Users className="size-5" style={{ color: '#10B981' }} />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: '#666666' }}>Total Active Nodes</p>
          </div>
          <p className="text-3xl font-black text-white">{metrics.totalActiveNodes.toLocaleString()}</p>
          <p className="text-xs mt-2" style={{ color: '#444444' }}>Verified Merchants + Bungees</p>
        </div>
      </div>

      {/* === GLOBAL NETWORK PULSE - Real-Time Activity Stream === */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)' }}>
              <Zap className="size-5" style={{ color: '#FF6B00' }} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Global Network Pulse</h2>
              <p className="text-xs" style={{ color: '#666666' }}>Real-time cross-ecosystem activity</p>
            </div>
          </div>
          
          {/* Filter Tabs */}
          <div className="flex gap-2">
            <button 
              onClick={() => setFilter('all')} 
              className="px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors"
              style={{ 
                backgroundColor: filter === 'all' ? '#FF6B00' : '#111111',
                color: filter === 'all' ? '#FFFFFF' : '#888888',
                border: filter === 'all' ? 'none' : '1px solid #222222'
              }}
            >
              ALL
            </button>
            <button 
              onClick={() => setFilter('business')} 
              className="px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors flex items-center gap-2"
              style={{ 
                backgroundColor: filter === 'business' ? '#FF6B00' : '#111111',
                color: filter === 'business' ? '#FFFFFF' : '#888888',
                border: filter === 'business' ? 'none' : '1px solid #222222'
              }}
            >
              <Building2 className="size-3.5" />
              MERCHANTS
            </button>
            <button 
              onClick={() => setFilter('bungee')} 
              className="px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors flex items-center gap-2"
              style={{ 
                backgroundColor: filter === 'bungee' ? '#FF6B00' : '#111111',
                color: filter === 'bungee' ? '#FFFFFF' : '#888888',
                border: filter === 'bungee' ? 'none' : '1px solid #222222'
              }}
            >
              <UserCheck className="size-3.5" />
              BUNGEES
            </button>
          </div>
        </div>

        <div 
          className="rounded-xl overflow-hidden"
          style={{ 
            backgroundColor: '#111111', 
            border: '1px solid #1A1A1A',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}
        >
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#0D0D0D' }}>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Type</th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Entity</th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Activity</th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Volume</th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Allocation</th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Time</th>
                  <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredActivities.map((act) => {
                  const statusStyle = getStatusBadge(act.status)
                  return (
                    <tr key={act.id} style={{ borderBottom: '1px solid #1A1A1A' }} className="hover:bg-[#151515] transition-colors">
                      <td className="px-5 py-4">
                        <span 
                          className="px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide"
                          style={{ 
                            backgroundColor: act.type === 'business' ? 'rgba(255,107,0,0.1)' : 'rgba(255,255,255,0.05)',
                            color: act.type === 'business' ? '#FF6B00' : '#CCCCCC',
                            border: act.type === 'business' ? '1px solid rgba(255,107,0,0.2)' : '1px solid rgba(255,255,255,0.1)'
                          }}
                        >
                          {act.type === 'business' ? 'MERCHANT' : 'BUNGEE'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => setOpenParty({ name: act.target, type: act.type })}
                          className="font-semibold text-white inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                          style={{ textUnderlineOffset: '3px' }}
                        >
                          {act.target}
                          <Eye className="size-3.5" style={{ color: '#FF6B00' }} />
                        </button>
                      </td>
                      <td className="px-5 py-4 text-sm" style={{ color: '#999999' }}>{act.detail}</td>
                      <td className="px-5 py-4 font-bold font-mono" style={{ color: '#FF6B00' }}>{act.volume}</td>
                      <td className="px-5 py-4 text-xs font-mono" style={{ color: '#666666' }}>{act.allocation || '—'}</td>
                      <td className="px-5 py-4 text-sm" style={{ color: '#555555' }}>{act.time}</td>
                      <td className="px-5 py-4">
                        <span 
                          className="px-3 py-1.5 rounded-md text-xs font-bold"
                          style={{ 
                            backgroundColor: statusStyle.bg,
                            color: statusStyle.text,
                            border: `1px solid ${statusStyle.border}`
                          }}
                        >
                          {act.status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden divide-y" style={{ borderColor: '#1A1A1A' }}>
            {filteredActivities.map((act) => {
              const statusStyle = getStatusBadge(act.status)
              return (
                <div key={act.id} className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span 
                      className="px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide"
                      style={{ 
                        backgroundColor: act.type === 'business' ? 'rgba(255,107,0,0.1)' : 'rgba(255,255,255,0.05)',
                        color: act.type === 'business' ? '#FF6B00' : '#CCCCCC',
                        border: act.type === 'business' ? '1px solid rgba(255,107,0,0.2)' : '1px solid rgba(255,255,255,0.1)'
                      }}
                    >
                      {act.type === 'business' ? 'MERCHANT' : 'BUNGEE'}
                    </span>
                    <span 
                      className="px-3 py-1.5 rounded-md text-xs font-bold"
                      style={{ 
                        backgroundColor: statusStyle.bg,
                        color: statusStyle.text,
                        border: `1px solid ${statusStyle.border}`
                      }}
                    >
                      {act.status}
                    </span>
                  </div>
                  <button
                    onClick={() => setOpenParty({ name: act.target, type: act.type })}
                    className="font-bold text-white inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                    style={{ textUnderlineOffset: '3px' }}
                  >
                    {act.target}
                    <Eye className="size-3.5" style={{ color: '#FF6B00' }} />
                  </button>
                  <p className="text-sm" style={{ color: '#999999' }}>{act.detail}</p>
                  {act.allocation && (
                    <p className="text-xs font-mono" style={{ color: '#666666' }}>{act.allocation}</p>
                  )}
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-bold font-mono" style={{ color: '#FF6B00' }}>{act.volume}</span>
                    <span className="text-xs" style={{ color: '#555555' }}>{act.time}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* === AI INTEGRITY & FRAUD CONTROL QUEUE === */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
            <AlertTriangle className="size-5" style={{ color: '#EF4444' }} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">AI System Guardrails & Exception Logs</h2>
            <p className="text-xs" style={{ color: '#666666' }}>Automated fraud detection & compliance queue</p>
          </div>
          <span 
            className="ml-auto px-3 py-1 rounded-full text-xs font-bold"
            style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' }}
          >
            {flaggedItems.length} FLAGGED
          </span>
        </div>

        <div 
          className="rounded-xl overflow-hidden"
          style={{ 
            backgroundColor: '#111111', 
            border: '1px solid #1A1A1A',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}
        >
          {flaggedItems.length === 0 ? (
            <div className="p-12 text-center">
              <CheckCircle className="size-12 mx-auto mb-4" style={{ color: '#10B981' }} />
              <p className="text-lg font-semibold text-white">All Clear</p>
              <p className="text-sm" style={{ color: '#666666' }}>No flagged accounts or submissions</p>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#0D0D0D' }}>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Account</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Type</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Flag Reason</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Severity</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Trust Score</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Time</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flaggedItems.map((item) => {
                      const severityStyle = getSeverityColor(item.severity)
                      return (
                        <tr key={item.id} style={{ borderBottom: '1px solid #1A1A1A' }} className="hover:bg-[#151515] transition-colors">
                          <td className="px-5 py-4 font-semibold text-white font-mono">{item.accountName}</td>
                          <td className="px-5 py-4">
                            <span 
                              className="px-3 py-1.5 rounded-md text-xs font-bold uppercase"
                              style={{ 
                                backgroundColor: item.accountType === 'business' ? 'rgba(255,107,0,0.1)' : 'rgba(255,255,255,0.05)',
                                color: item.accountType === 'business' ? '#FF6B00' : '#CCCCCC',
                              }}
                            >
                              {item.accountType}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-sm" style={{ color: '#999999', maxWidth: '300px' }}>{item.flagReason}</td>
                          <td className="px-5 py-4">
                            <span 
                              className="px-3 py-1.5 rounded-md text-xs font-bold uppercase"
                              style={{ 
                                backgroundColor: severityStyle.bg,
                                color: severityStyle.text,
                                border: `1px solid ${severityStyle.border}`
                              }}
                            >
                              {item.severity}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <span 
                              className="font-bold font-mono"
                              style={{ color: item.trustScore && item.trustScore < 30 ? '#EF4444' : item.trustScore && item.trustScore < 50 ? '#FBB024' : '#10B981' }}
                            >
                              {item.trustScore || '—'}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-sm" style={{ color: '#555555' }}>{item.timestamp}</td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => handleApproveOverride(item.id)}
                                className="px-3 py-2 rounded-lg text-xs font-bold transition-colors hover:opacity-80"
                                style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', border: '1px solid rgba(16, 185, 129, 0.3)' }}
                              >
                                Approve Override
                              </button>
                              <button 
                                onClick={() => handleDeplatform(item.id)}
                                className="px-3 py-2 rounded-lg text-xs font-bold transition-colors hover:opacity-80"
                                style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.3)' }}
                              >
                                De-platform
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden divide-y" style={{ borderColor: '#1A1A1A' }}>
                {flaggedItems.map((item) => {
                  const severityStyle = getSeverityColor(item.severity)
                  return (
                    <div key={item.id} className="p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white font-mono">{item.accountName}</span>
                        <span 
                          className="px-3 py-1.5 rounded-md text-xs font-bold uppercase"
                          style={{ 
                            backgroundColor: severityStyle.bg,
                            color: severityStyle.text,
                          }}
                        >
                          {item.severity}
                        </span>
                      </div>
                      <p className="text-sm" style={{ color: '#999999' }}>{item.flagReason}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs" style={{ color: '#555555' }}>Trust Score: <span className="font-bold" style={{ color: item.trustScore && item.trustScore < 30 ? '#EF4444' : '#FBB024' }}>{item.trustScore || '—'}</span></span>
                        <span className="text-xs" style={{ color: '#555555' }}>{item.timestamp}</span>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <button 
                          onClick={() => handleApproveOverride(item.id)}
                          className="flex-1 py-2 rounded-lg text-xs font-bold"
                          style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => handleDeplatform(item.id)}
                          className="flex-1 py-2 rounded-lg text-xs font-bold"
                          style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#EF4444' }}
                        >
                          De-platform
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </>
          )}
        </div>
      </div>
      </>
      )}

      {section === 'ledger' && (
        <>
          {/* === IDENTITY LEDGER (THE CLOUD VAULT) === */}
          <div className="mb-6">
            <div
              className="p-6 rounded-xl relative overflow-hidden mb-6"
              style={{ backgroundColor: '#111111', border: '1px solid #1A1A1A', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
            >
              <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #FF6B00, #FF8C00)' }} />
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(255, 107, 0, 0.1)' }}>
                    <Fingerprint className="size-5" style={{ color: '#FF6B00' }} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">The Cloud Vault</h2>
                    <p className="text-xs" style={{ color: '#666666' }}>Unified identity ledger across all onboarded networks</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="px-4 py-2 rounded-lg text-center" style={{ backgroundColor: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)' }}>
                    <p className="text-xl font-black" style={{ color: '#3B82F6' }}>{totalContacts}</p>
                    <p className="text-[10px] uppercase tracking-wider" style={{ color: '#666666' }}>Contacts</p>
                  </div>
                  <div className="px-4 py-2 rounded-lg text-center" style={{ backgroundColor: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>
                    <p className="text-xl font-black" style={{ color: '#10B981' }}>{convertedContacts}</p>
                    <p className="text-[10px] uppercase tracking-wider" style={{ color: '#666666' }}>Converted</p>
                  </div>
                  <div className="px-4 py-2 rounded-lg text-center" style={{ backgroundColor: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.25)' }}>
                    <p className="text-xl font-black" style={{ color: '#FF6B00' }}>{conversionRate}%</p>
                    <p className="text-[10px] uppercase tracking-wider" style={{ color: '#666666' }}>Rate</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4" style={{ color: '#555555' }} />
                <input
                  value={contactSearch}
                  onChange={(e) => setContactSearch(e.target.value)}
                  placeholder="Search by name, email, or network..."
                  className="w-full pl-10 pr-4 py-3 rounded-lg text-sm outline-none"
                  style={{ backgroundColor: '#111111', border: '1px solid #222222', color: '#FFFFFF' }}
                />
              </div>
              <div className="flex gap-2 p-1 rounded-lg" style={{ backgroundColor: '#111111', border: '1px solid #222222' }}>
                {(['all', 'converted', 'unconverted'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setContactFilter(f)}
                    className="px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wide cursor-pointer transition-colors"
                    style={{
                      backgroundColor: contactFilter === f ? '#FF6B00' : 'transparent',
                      color: contactFilter === f ? '#FFFFFF' : '#888888',
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setBlitzOpen(true)}
                disabled={selectedContacts.length === 0}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-bold uppercase tracking-wide transition-opacity"
                style={{
                  backgroundColor: '#FF6B00',
                  color: '#FFFFFF',
                  opacity: selectedContacts.length === 0 ? 0.4 : 1,
                  cursor: selectedContacts.length === 0 ? 'not-allowed' : 'pointer',
                }}
              >
                <Zap className="size-4" />
                Blitz Campaign
                {selectedContacts.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: 'rgba(255,255,255,0.25)' }}>
                    {selectedContacts.length}
                  </span>
                )}
              </button>
            </div>

            {/* Quick sort / filter by city + industry */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-4">
              <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
                <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#555555' }}>City</label>
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none cursor-pointer"
                  style={{ backgroundColor: '#111111', border: '1px solid #222222', color: '#FFFFFF' }}
                >
                  <option value="all">All Cities</option>
                  {cityOptions.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
                <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Industry</label>
                <select
                  value={industryFilter}
                  onChange={(e) => setIndustryFilter(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none cursor-pointer"
                  style={{ backgroundColor: '#111111', border: '1px solid #222222', color: '#FFFFFF' }}
                >
                  <option value="all">All Industries</option>
                  {industryOptions.map((ind) => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
                <label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none cursor-pointer"
                  style={{ backgroundColor: '#111111', border: '1px solid #222222', color: '#FFFFFF' }}
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="city">City (A-Z)</option>
                  <option value="industry">Industry (A-Z)</option>
                  <option value="referrals">Referrals (High-Low)</option>
                  <option value="value">Lifetime Value (High-Low)</option>
                </select>
              </div>
              {(cityFilter !== 'all' || industryFilter !== 'all') && (
                <div className="flex flex-col justify-end">
                  <button
                    onClick={() => { setCityFilter('all'); setIndustryFilter('all') }}
                    className="px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors"
                    style={{ backgroundColor: '#0A0A0A', color: '#888888', border: '1px solid #222222' }}
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>

            <p className="text-xs mb-3" style={{ color: '#555555' }}>
              Showing <span className="font-bold" style={{ color: '#FF6B00' }}>{filteredContacts.length}</span> of {totalContacts} identities
            </p>

            {/* Contacts Table */}
            <div className="rounded-xl overflow-hidden" style={{ backgroundColor: '#111111', border: '1px solid #1A1A1A', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              <div className="overflow-x-auto">
                <table className="w-full text-left" style={{ borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#0D0D0D' }}>
                      <th className="px-5 py-4 w-10">
                        <input
                          type="checkbox"
                          checked={filteredContacts.length > 0 && selectedContacts.length === filteredContacts.length}
                          onChange={toggleAllContacts}
                          aria-label="Select all contacts"
                          className="size-4 cursor-pointer accent-[#FF6B00]"
                        />
                      </th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Contact</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider hidden md:table-cell" style={{ color: '#555555' }}>City</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider hidden lg:table-cell" style={{ color: '#555555' }}>Industry</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider hidden xl:table-cell" style={{ color: '#555555' }}>Network</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#555555' }}>Status</th>
                      <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-right" style={{ color: '#555555' }}>Open</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredContacts.map((c) => (
                      <tr
                        key={c.id}
                        onClick={() => setOpenContact(c)}
                        style={{ borderBottom: '1px solid #1A1A1A' }}
                        className="hover:bg-[#151515] transition-colors cursor-pointer"
                      >
                        <td className="px-5 py-4" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={selectedContacts.includes(c.id)}
                            onChange={() => toggleContact(c.id)}
                            aria-label={`Select ${c.name}`}
                            className="size-4 cursor-pointer accent-[#FF6B00]"
                          />
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="size-9 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: '#222222' }}>
                              {c.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white">{c.name}</p>
                              <p className="text-xs" style={{ color: '#666666' }}>{c.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm hidden md:table-cell" style={{ color: '#999999' }}>{c.city}</td>
                        <td className="px-5 py-4 hidden lg:table-cell">
                          <span className="px-3 py-1.5 rounded-md text-xs font-bold" style={{ backgroundColor: 'rgba(255,107,0,0.1)', color: '#FF8C00', border: '1px solid rgba(255,107,0,0.25)' }}>
                            {c.industry}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-sm hidden xl:table-cell" style={{ color: '#999999' }}>{c.network}</td>
                        <td className="px-5 py-4">
                          {c.converted ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-bold" style={{ backgroundColor: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.3)' }}>
                              <CheckCircle className="size-3" /> Bungee
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-bold" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: '#888888', border: '1px solid rgba(255,255,255,0.1)' }}>
                              <XCircle className="size-3" /> Not Converted
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <span className="inline-flex items-center justify-center size-8 rounded-lg" style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <Eye className="size-4" style={{ color: '#888888' }} />
                          </span>
                        </td>
                      </tr>
                    ))}
                    {filteredContacts.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-5 py-12 text-center text-sm" style={{ color: '#555555' }}>
                          No contacts match your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {/* === MERCHANT / BUNGEE PARTY DOSSIER MODAL === */}
      {openParty && (() => {
        const profile = getPartyProfile(openParty.name, openParty.type)
        const isMerchant = openParty.type === 'business'
        const accent = isMerchant ? '#FF6B00' : '#3B82F6'
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
            onClick={() => setOpenParty(null)}
          >
            <div
              className="w-full max-w-2xl rounded-xl overflow-hidden max-h-[90vh] flex flex-col"
              style={{ backgroundColor: '#111111', border: '1px solid #222222', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="p-6 relative" style={{ borderBottom: '1px solid #1A1A1A' }}>
                <div className="absolute top-0 left-0 w-full h-1" style={{ background: `linear-gradient(90deg, ${accent}, ${isMerchant ? '#FF8C00' : '#60A5FA'})` }} />
                <button
                  onClick={() => setOpenParty(null)}
                  className="absolute top-5 right-5 flex items-center justify-center size-8 rounded-lg transition-colors"
                  style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  aria-label="Close"
                >
                  <X className="size-4" style={{ color: '#888888' }} />
                </button>
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${accent}1A`, border: `1px solid ${accent}40` }}>
                    {isMerchant ? <Building2 className="size-7" style={{ color: accent }} /> : <UserCheck className="size-7" style={{ color: accent }} />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{openParty.name}</h3>
                    <div className="flex items-center flex-wrap gap-2 mt-1">
                      <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wide" style={{ backgroundColor: `${accent}1A`, color: accent, border: `1px solid ${accent}40` }}>
                        {isMerchant ? 'Merchant' : 'Bungee'}
                      </span>
                      <span className="text-xs" style={{ color: '#666666' }}>{profile.location}</span>
                      <span className="text-xs" style={{ color: '#444444' }}>•</span>
                      <span className="text-xs" style={{ color: '#666666' }}>Joined {profile.joined}</span>
                      {profile.industry && (
                        <>
                          <span className="text-xs" style={{ color: '#444444' }}>•</span>
                          <span className="text-xs" style={{ color: '#666666' }}>{profile.industry}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Scrollable body */}
              <div className="p-6 space-y-5 overflow-y-auto">
                {/* Trust score */}
                <div className="flex items-center justify-between px-4 py-3 rounded-lg" style={{ backgroundColor: '#0A0A0A', border: '1px solid #1A1A1A' }}>
                  <div className="flex items-center gap-2">
                    <Shield className="size-4" style={{ color: profile.trustScore >= 85 ? '#10B981' : profile.trustScore >= 70 ? '#FBB024' : '#EF4444' }} />
                    <span className="text-xs uppercase tracking-wider font-bold" style={{ color: '#666666' }}>Trust Score</span>
                  </div>
                  <span className="text-lg font-black" style={{ color: profile.trustScore >= 85 ? '#10B981' : profile.trustScore >= 70 ? '#FBB024' : '#EF4444' }}>
                    {profile.trustScore}/100
                  </span>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {profile.stats.map((s) => (
                    <div key={s.label} className="px-4 py-3 rounded-lg" style={{ backgroundColor: '#0A0A0A', border: '1px solid #1A1A1A' }}>
                      <p className="text-xl font-black text-white">{s.value}</p>
                      <p className="text-[10px] uppercase tracking-wider mt-1" style={{ color: '#666666' }}>{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Activity log */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Activity className="size-4" style={{ color: accent }} />
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Activity History</h4>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: '#888888' }}>
                      {profile.log.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {profile.log.map((entry, i) => {
                      const statusStyle = getStatusBadge(entry.status)
                      return (
                        <div key={i} className="flex items-start justify-between gap-3 p-3 rounded-lg" style={{ backgroundColor: '#0A0A0A', border: '1px solid #1A1A1A' }}>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-white">{entry.detail}</p>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="text-xs font-bold font-mono" style={{ color: accent }}>{entry.volume}</span>
                              <span className="text-xs" style={{ color: '#444444' }}>•</span>
                              <span className="text-xs" style={{ color: '#555555' }}>{entry.time}</span>
                            </div>
                          </div>
                          <span
                            className="px-2.5 py-1 rounded-md text-[10px] font-bold whitespace-nowrap"
                            style={{ backgroundColor: statusStyle.bg, color: statusStyle.text, border: `1px solid ${statusStyle.border}` }}
                          >
                            {entry.status}
                          </span>
                        </div>
                      )
                    })}
                    {profile.log.length === 0 && (
                      <p className="text-sm text-center py-6" style={{ color: '#555555' }}>No recorded activity yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })()}

      {/* === IDENTITY DETAIL MODAL === */}
      {openContact && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
          onClick={() => setOpenContact(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl overflow-hidden"
            style={{ backgroundColor: '#111111', border: '1px solid #222222', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 relative" style={{ borderBottom: '1px solid #1A1A1A' }}>
              <div className="absolute top-0 left-0 w-full h-1" style={{ background: 'linear-gradient(90deg, #FF6B00, #FF8C00)' }} />
              <button
                onClick={() => setOpenContact(null)}
                className="absolute top-5 right-5 flex items-center justify-center size-8 rounded-lg transition-colors"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                aria-label="Close"
              >
                <X className="size-4" style={{ color: '#888888' }} />
              </button>
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-full flex items-center justify-center text-lg font-black text-white" style={{ backgroundColor: '#222222' }}>
                  {openContact.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{openContact.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    {openContact.converted ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold" style={{ backgroundColor: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.3)' }}>
                        <CheckCircle className="size-3" /> Active Bungee
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: '#888888', border: '1px solid rgba(255,255,255,0.1)' }}>
                        <XCircle className="size-3" /> Prospect
                      </span>
                    )}
                    <span className="px-2.5 py-1 rounded-md text-xs font-bold" style={{ backgroundColor: 'rgba(255,107,0,0.1)', color: '#FF8C00', border: '1px solid rgba(255,107,0,0.25)' }}>
                      {openContact.industry}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              {/* Converted stats */}
              {openContact.converted && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="px-4 py-3 rounded-lg" style={{ backgroundColor: '#0A0A0A', border: '1px solid #1A1A1A' }}>
                    <p className="text-2xl font-black" style={{ color: '#FF6B00' }}>{openContact.referrals}</p>
                    <p className="text-[10px] uppercase tracking-wider" style={{ color: '#666666' }}>Total Referrals</p>
                  </div>
                  <div className="px-4 py-3 rounded-lg" style={{ backgroundColor: '#0A0A0A', border: '1px solid #1A1A1A' }}>
                    <p className="text-2xl font-black" style={{ color: '#10B981' }}>${openContact.lifetimeValue.toLocaleString()}</p>
                    <p className="text-[10px] uppercase tracking-wider" style={{ color: '#666666' }}>Lifetime Value</p>
                  </div>
                </div>
              )}

              {/* Detail rows */}
              <div className="space-y-1">
                {[
                  { icon: Mail, label: 'Email', value: openContact.email },
                  { icon: MessageSquare, label: 'Phone', value: openContact.phone },
                  { icon: Building2, label: 'Network', value: openContact.network },
                  { icon: Database, label: 'City', value: openContact.city },
                  { icon: Activity, label: 'Industry', value: openContact.industry },
                  { icon: Users, label: 'Data Source', value: openContact.source },
                  { icon: Clock, label: 'Joined', value: openContact.joinedDate },
                  { icon: Clock, label: 'Last Active', value: openContact.lastActive },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-2.5" style={{ borderBottom: '1px solid #1A1A1A' }}>
                    <div className="flex items-center gap-2">
                      <row.icon className="size-4" style={{ color: '#555555' }} />
                      <span className="text-xs uppercase tracking-wider font-bold" style={{ color: '#666666' }}>{row.label}</span>
                    </div>
                    <span className="text-sm font-medium text-white">{row.value}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => {
                    setSelectedContacts([openContact.id])
                    setOpenContact(null)
                    setBlitzOpen(true)
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wide"
                  style={{ backgroundColor: '#FF6B00', color: '#FFFFFF' }}
                >
                  <Zap className="size-4" /> Send Campaign
                </button>
                <button
                  onClick={() => setOpenContact(null)}
                  className="px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wide"
                  style={{ backgroundColor: '#0A0A0A', color: '#888888', border: '1px solid #222222' }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* === BLITZ CAMPAIGN MODAL === */}
      {blitzOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}
          onClick={() => !blitzSent && setBlitzOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl overflow-hidden"
            style={{ backgroundColor: '#111111', border: '1px solid #222222', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6" style={{ borderBottom: '1px solid #1A1A1A' }}>
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(255,107,0,0.15)' }}>
                  <Zap className="size-5" style={{ color: '#FF6B00' }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Blitz Campaign</h3>
                  <p className="text-xs" style={{ color: '#666666' }}>
                    Broadcasting to <span className="font-bold" style={{ color: '#FF6B00' }}>{selectedContacts.length}</span> selected contact{selectedContacts.length === 1 ? '' : 's'}
                  </p>
                </div>
              </div>
            </div>

            {blitzSent ? (
              <div className="flex flex-col items-center justify-center gap-3 p-10">
                <div className="size-14 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(16,185,129,0.15)' }}>
                  <Send className="size-6" style={{ color: '#10B981' }} />
                </div>
                <p className="font-bold text-white">Blast Launched</p>
                <p className="text-sm text-center" style={{ color: '#666666' }}>
                  Your {blitzChannel === 'email' ? 'email' : 'SMS'} campaign is being delivered to {selectedContacts.length} contacts.
                </p>
              </div>
            ) : (
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setBlitzChannel('email')}
                    className="flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-colors"
                    style={{
                      backgroundColor: blitzChannel === 'email' ? '#FF6B00' : '#0A0A0A',
                      color: blitzChannel === 'email' ? '#FFFFFF' : '#888888',
                      border: blitzChannel === 'email' ? 'none' : '1px solid #222222',
                    }}
                  >
                    <Mail className="size-4" /> Email
                  </button>
                  <button
                    onClick={() => setBlitzChannel('sms')}
                    className="flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-colors"
                    style={{
                      backgroundColor: blitzChannel === 'sms' ? '#FF6B00' : '#0A0A0A',
                      color: blitzChannel === 'sms' ? '#FFFFFF' : '#888888',
                      border: blitzChannel === 'sms' ? 'none' : '1px solid #222222',
                    }}
                  >
                    <MessageSquare className="size-4" /> SMS
                  </button>
                </div>

                {blitzChannel === 'email' && (
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider block mb-2" style={{ color: '#666666' }}>Subject Line</label>
                    <input
                      value={blitzSubject}
                      onChange={(e) => setBlitzSubject(e.target.value)}
                      placeholder="Join the Bungee network today"
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none"
                      style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', color: '#FFFFFF' }}
                    />
                  </div>
                )}

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider block mb-2" style={{ color: '#666666' }}>Message</label>
                  <textarea
                    value={blitzMessage}
                    onChange={(e) => setBlitzMessage(e.target.value)}
                    rows={5}
                    placeholder={blitzChannel === 'email' ? 'Write your email message...' : 'Write your SMS message (160 char recommended)...'}
                    className="w-full px-4 py-3 rounded-lg text-sm outline-none resize-none"
                    style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', color: '#FFFFFF' }}
                  />
                  {blitzChannel === 'sms' && (
                    <p className="text-[10px] text-right mt-1" style={{ color: '#555555' }}>{blitzMessage.length} characters</p>
                  )}
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setBlitzOpen(false)}
                    className="px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors"
                    style={{ backgroundColor: '#0A0A0A', color: '#888888', border: '1px solid #222222' }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={launchBlitz}
                    disabled={!blitzMessage.trim() || (blitzChannel === 'email' && !blitzSubject.trim())}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-opacity"
                    style={{
                      backgroundColor: '#FF6B00',
                      color: '#FFFFFF',
                      opacity: !blitzMessage.trim() || (blitzChannel === 'email' && !blitzSubject.trim()) ? 0.4 : 1,
                    }}
                  >
                    <Send className="size-4" /> Launch Blast
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
