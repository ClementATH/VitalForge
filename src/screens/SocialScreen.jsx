import React, { useState, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, MessageCircle, Share2, Flame, Trophy, TrendingUp, Send, Sparkles, Zap,
  Users, Target, Crown, Dumbbell, Award, Droplets, Shield, Brain, Moon, Mountain,
  Clock, Star, ChevronRight, Check, Lock, Timer, Footprints, Salad, GlassWater,
  Cigarette, MessageSquare, Swords, Image as ImageIcon, X,
} from 'lucide-react'
import { useStore } from '../hooks/useStore'
import { staggerContainer, staggerItem, haptic } from '../lib/animations'
import { timeAgo } from '../lib/utils'
import ProgressRing from '../components/ProgressRing'

// ── Icon Map for Achievements ──
const iconMap = {
  Flame, Zap, Crown, Dumbbell, Trophy, TrendingUp, Award, Droplets,
  Shield, Brain, Target, Users, Moon, Mountain, Weight: Dumbbell,
}

// ── Post Type Config ──
const typeConfig = {
  pr: { color: 'from-vf-accent to-vf-accentBr', icon: Trophy, label: 'New PR' },
  progress: { color: 'from-vf-nutrition to-[#9DC5B2]', icon: TrendingUp, label: 'Progress' },
  milestone: { color: 'from-vf-social to-[#D6B8E6]', icon: Flame, label: 'Milestone' },
  workout: { color: 'from-vf-workout to-[#E8967E]', icon: Zap, label: 'Workout' },
  insight: { color: 'from-vf-habits to-[#9ACAD7]', icon: Sparkles, label: 'Insight' },
}

// ── Challenge Difficulty Colors ──
const difficultyConfig = {
  Beginner: { color: '#81B29A', bg: 'rgba(129,178,154,0.12)' },
  Intermediate: { color: '#E8B86D', bg: 'rgba(232,184,109,0.12)' },
  Advanced: { color: '#E07A5F', bg: 'rgba(224,122,95,0.12)' },
}

// ── Challenge Category Colors ──
const challengeCategoryConfig = {
  Strength: { color: '#E07A5F', icon: Dumbbell },
  Endurance: { color: '#E8B86D', icon: Flame },
  Nutrition: { color: '#81B29A', icon: Salad },
  Wellness: { color: '#7EB8C9', icon: Shield },
  Community: { color: '#C9A0DC', icon: Users },
}

// ── Achievement Category Config ──
const achievementCategoryConfig = {
  strength: { color: '#E07A5F', label: 'Strength' },
  consistency: { color: '#E8B86D', label: 'Consistency' },
  wellness: { color: '#7EB8C9', label: 'Wellness' },
  nutrition: { color: '#81B29A', label: 'Nutrition' },
  social: { color: '#C9A0DC', label: 'Social' },
}

// ── Challenges Data ──
const challengesData = [
  {
    id: 'c_featured',
    name: 'Iron Marathon',
    description: 'Lift 50,000 lbs total volume in one week. Push your limits and earn the Iron Marathon badge.',
    icon: Dumbbell,
    category: 'Strength',
    color: '#E07A5F',
    participants: 18400,
    timeRemaining: '4 days',
    difficulty: 'Advanced',
    reward: 'Iron Marathon Badge',
    goal: 50000,
    currentProgress: 22400,
    friendsJoined: 3,
    featured: true,
  },
  {
    id: 'c1',
    name: '100k Steps Week',
    description: 'Walk 100,000 steps in 7 days. Every step counts toward this endurance milestone.',
    icon: Footprints,
    category: 'Endurance',
    color: '#E8B86D',
    participants: 12400,
    timeRemaining: '2 days',
    difficulty: 'Intermediate',
    reward: 'Pavement Pounder Badge',
    goal: 100000,
    currentProgress: 68000,
    friendsJoined: 5,
    featured: false,
  },
  {
    id: 'c2',
    name: 'Squat Every Day',
    description: 'Perform squats 7 days in a row. Build consistency and leg strength.',
    icon: Dumbbell,
    category: 'Strength',
    color: '#E07A5F',
    participants: 8200,
    timeRemaining: '5 days',
    difficulty: 'Intermediate',
    reward: 'Squat King Badge',
    goal: 7,
    currentProgress: 3,
    friendsJoined: 2,
    featured: false,
  },
  {
    id: 'c3',
    name: 'Protein Streak',
    description: 'Hit 80%+ of your protein target for 5 consecutive days.',
    icon: Target,
    category: 'Nutrition',
    color: '#81B29A',
    participants: 15800,
    timeRemaining: '4 days',
    difficulty: 'Beginner',
    reward: 'Macro Master Badge',
    goal: 5,
    currentProgress: 2,
    friendsJoined: 4,
    featured: false,
  },
  {
    id: 'c4',
    name: 'Hydration Hero',
    description: 'Drink 8+ glasses of water every day for 7 consecutive days.',
    icon: GlassWater,
    category: 'Wellness',
    color: '#7EB8C9',
    participants: 21300,
    timeRemaining: '3 days',
    difficulty: 'Beginner',
    reward: 'Hydration Hero Badge',
    goal: 7,
    currentProgress: 4,
    friendsJoined: 7,
    featured: false,
  },
  {
    id: 'c5',
    name: 'Mind & Muscle',
    description: 'Meditate and complete a workout on the same day, 5 times in a week.',
    icon: Brain,
    category: 'Wellness',
    color: '#7EB8C9',
    participants: 6100,
    timeRemaining: '5 days',
    difficulty: 'Intermediate',
    reward: 'Zen Warrior Badge',
    goal: 5,
    currentProgress: 1,
    friendsJoined: 1,
    featured: false,
  },
  {
    id: 'c6',
    name: 'Social Spark',
    description: 'Share 3 workout posts this week and inspire the community.',
    icon: MessageSquare,
    category: 'Community',
    color: '#C9A0DC',
    participants: 9700,
    timeRemaining: '6 days',
    difficulty: 'Beginner',
    reward: 'Community Champion Badge',
    goal: 3,
    currentProgress: 1,
    friendsJoined: 6,
    featured: false,
  },
  {
    id: 'c7',
    name: 'Clean Machine',
    description: 'Zero alcohol for 14 consecutive days. Your body and mind will thank you.',
    icon: Shield,
    category: 'Wellness',
    color: '#7EB8C9',
    participants: 5100,
    timeRemaining: '9 days',
    difficulty: 'Advanced',
    reward: 'Clean Streak Badge',
    goal: 14,
    currentProgress: 5,
    friendsJoined: 2,
    featured: false,
  },
]

// ── Leaderboard Data ──
const leaderboardUsers = [
  { id: 'lb1', name: 'Sarah J.', avatar: 'SJ', volume: 42450, streak: 34, wellness: 92, prs: 18 },
  { id: 'lb2', name: 'Marcus J.', avatar: 'MJ', volume: 38200, streak: 28, wellness: 88, prs: 15 },
  { id: 'lb3', name: 'Alex W.', avatar: 'AW', volume: 35800, streak: 45, wellness: 95, prs: 12 },
  { id: 'lb_you', name: 'You', avatar: null, volume: 0, streak: 0, wellness: 0, prs: 0, isYou: true },
  { id: 'lb4', name: 'Jordan K.', avatar: 'JK', volume: 28100, streak: 21, wellness: 78, prs: 9 },
  { id: 'lb5', name: 'Priya P.', avatar: 'PP', volume: 26400, streak: 19, wellness: 85, prs: 11 },
  { id: 'lb6', name: 'Tyler B.', avatar: 'TB', volume: 24800, streak: 15, wellness: 72, prs: 7 },
  { id: 'lb7', name: 'Emma W.', avatar: 'EW', volume: 22100, streak: 52, wellness: 90, prs: 6 },
  { id: 'lb8', name: 'David P.', avatar: 'DP', volume: 19600, streak: 11, wellness: 82, prs: 8 },
]

const rankMedalColors = ['#E8B86D', '#D6D3D1', '#E07A5F']

// ── PostCard Component ──
function PostCard({ post, isLiked, onLike, comments, onComment, reactions, onReaction, onShare }) {
  const config = typeConfig[post.type] || typeConfig.workout
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [showHeartAnim, setShowHeartAnim] = useState(false)
  const [showReactions, setShowReactions] = useState(false)
  const lastTapRef = useRef(0)
  const longPressRef = useRef(null)

  const postComments = comments || []
  const postReactions = reactions || {}

  const handleDoubleTap = () => {
    const now = Date.now()
    if (now - lastTapRef.current < 300) {
      if (!isLiked) onLike(post.id)
      setShowHeartAnim(true)
      haptic(15)
      setTimeout(() => setShowHeartAnim(false), 800)
    }
    lastTapRef.current = now
  }

  const handleLongPress = () => {
    longPressRef.current = setTimeout(() => {
      setShowReactions(true)
      haptic(10)
    }, 500)
  }

  const handleCommentSubmit = () => {
    if (!commentText.trim()) return
    onComment(post.id, commentText.trim())
    setCommentText('')
  }

  const REACTION_EMOJIS = [
    { emoji: '\u{1F525}', label: 'fire' },
    { emoji: '\u{1F4AA}', label: 'muscle' },
    { emoji: '\u{1F44F}', label: 'clap' },
    { emoji: '\u{1F4AF}', label: '100' },
    { emoji: '\u{1F929}', label: 'star-eyes' },
  ]

  return (
    <motion.div variants={staggerItem} className="crystal-card overflow-hidden relative">
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${config.color}`} />

      {/* Double-tap heart overlay */}
      <AnimatePresence>
        {showHeartAnim && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.3, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <Heart size={64} className="text-vf-danger" fill="currentColor" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-4 pt-4" onClick={handleDoubleTap}>
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr ${config.color}`}>
              <div className="w-full h-full rounded-full bg-vf-surface2 flex items-center justify-center border-2 border-vf-bg">
                <span className="text-[10px] font-bold text-vf-text">{post.avatar || post.user.slice(0, 2).toUpperCase()}</span>
              </div>
            </div>
            <div>
              <div className="text-sm font-bold text-vf-text flex items-center gap-1.5">
                {post.user}
                <config.icon size={12} className="text-vf-accent" />
              </div>
              <div className="text-[10px] text-vf-dim">{timeAgo(post.createdAt)} -- {config.label}</div>
            </div>
          </div>
        </div>

        <p className="text-sm text-vf-secondary leading-relaxed mb-3">{post.content}</p>

        {/* Post Image */}
        {post.imageUrl && (
          <div className="rounded-xl overflow-hidden mb-3 -mx-1">
            <img src={post.imageUrl} className="w-full object-cover max-h-64 rounded-xl" alt="" />
          </div>
        )}

        {post.stats && (
          <div className="flex gap-2 mb-3 flex-wrap">
            {Object.entries(post.stats).filter(([k]) => k !== 'type').map(([k, v]) => (
              <div key={k} className="bg-vf-surface2 px-2.5 py-1.5 rounded-lg border border-white/[0.04]">
                <div className="text-[8px] text-vf-muted uppercase font-bold">{k}</div>
                <div className="text-[11px] font-mono font-bold text-vf-text">{v}</div>
              </div>
            ))}
          </div>
        )}

        {/* Reaction pills */}
        {Object.keys(postReactions).length > 0 && (
          <div className="flex gap-1.5 mb-3 flex-wrap">
            {Object.entries(postReactions).map(([emoji, count]) => (
              <span key={emoji} className="bg-vf-surface2 px-2 py-1 rounded-full text-xs border border-white/[0.04]">
                {emoji} <span className="font-bold text-vf-dim">{count}</span>
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-5 pt-3 border-t border-white/[0.04]" onClick={e => e.stopPropagation()}>
          {/* Like button with reactions */}
          <div className="relative">
            <motion.button
              onClick={() => { onLike(post.id); haptic(10) }}
              onPointerDown={handleLongPress}
              onPointerUp={() => clearTimeout(longPressRef.current)}
              onPointerLeave={() => clearTimeout(longPressRef.current)}
              whileTap={{ scale: 1.3 }}
              className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${isLiked ? 'text-vf-danger' : 'text-vf-muted'}`}
            >
              <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
              {post.likes}
            </motion.button>

            {/* Reaction popup */}
            <AnimatePresence>
              {showReactions && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0, y: 5 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="absolute -top-12 left-0 flex gap-1 bg-vf-surface1 border border-white/[0.08] rounded-2xl p-1.5 shadow-xl z-30"
                >
                  {REACTION_EMOJIS.map(r => (
                    <button
                      key={r.label}
                      onClick={() => { onReaction(post.id, r.emoji); setShowReactions(false); haptic(10) }}
                      className="w-8 h-8 rounded-lg hover:bg-vf-surface2 flex items-center justify-center text-lg active:scale-125 transition-transform"
                    >
                      {r.emoji}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
            {showReactions && <div className="fixed inset-0 z-20" onClick={() => setShowReactions(false)} />}
          </div>

          <button
            onClick={() => setShowComments(!showComments)}
            className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${showComments ? 'text-vf-social' : 'text-vf-muted'}`}
          >
            <MessageCircle size={16} fill={showComments ? 'currentColor' : 'none'} />
            {post.comments}
          </button>
          <button
            onClick={() => onShare(post)}
            className="flex items-center gap-1.5 text-xs font-bold text-vf-muted ml-auto"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* Expandable Comments */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/[0.04]"
          >
            <div className="px-4 py-3 space-y-3">
              {postComments.length === 0 && (
                <p className="text-[11px] text-vf-muted text-center py-2">No comments yet. Be the first!</p>
              )}
              {postComments.slice(-3).map(cmt => (
                <div key={cmt.id} className="flex gap-2">
                  <div className="w-6 h-6 rounded-full bg-vf-surface3 flex items-center justify-center shrink-0">
                    <span className="text-[7px] font-bold text-vf-dim">{cmt.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-vf-text">{cmt.user}</span>
                      <span className="text-[9px] text-vf-muted">{timeAgo(cmt.createdAt)}</span>
                    </div>
                    <p className="text-[11px] text-vf-secondary leading-relaxed">{cmt.text}</p>
                  </div>
                </div>
              ))}
              {postComments.length > 3 && (
                <p className="text-[10px] text-vf-social font-bold text-center">View all {postComments.length} comments</p>
              )}

              {/* Comment input */}
              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleCommentSubmit()}
                  placeholder="Add a comment..."
                  className="flex-1 bg-vf-surface2 rounded-xl px-3 py-2 text-[11px] text-vf-text outline-none placeholder:text-vf-muted border border-white/[0.04]"
                />
                <button
                  onClick={handleCommentSubmit}
                  disabled={!commentText.trim()}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                    commentText.trim() ? 'bg-vf-social text-white' : 'bg-vf-surface2 text-vf-dim'
                  }`}
                >
                  <Send size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ── Challenge Card Component ──
function ChallengeCard({ challenge, joined, onToggle }) {
  const catConfig = challengeCategoryConfig[challenge.category]
  const diffConfig = difficultyConfig[challenge.difficulty]
  const progressPct = Math.min((challenge.currentProgress / challenge.goal) * 100, 100)
  const CatIcon = catConfig?.icon || Target

  return (
    <motion.div variants={staggerItem} className="crystal-card overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: challenge.color }} />

      <div className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${challenge.color}15` }}
          >
            <challenge.icon size={20} style={{ color: challenge.color }} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="text-sm font-bold text-vf-text truncate">{challenge.name}</h3>
              <span
                className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase shrink-0"
                style={{ color: diffConfig.color, backgroundColor: diffConfig.bg }}
              >
                {challenge.difficulty}
              </span>
            </div>
            <p className="text-[11px] text-vf-dim leading-relaxed line-clamp-2">{challenge.description}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[10px] text-vf-muted font-bold">
              {challenge.currentProgress.toLocaleString()} / {challenge.goal.toLocaleString()}
            </span>
            <span className="text-[10px] font-mono font-bold" style={{ color: challenge.color }}>
              {Math.round(progressPct)}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-vf-surface3 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: challenge.color }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* Meta Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-[10px] text-vf-dim">
              <Users size={10} /> {challenge.participants.toLocaleString()}
            </span>
            <span className="flex items-center gap-1 text-[10px] text-vf-dim">
              <Clock size={10} /> {challenge.timeRemaining}
            </span>
            <span className="flex items-center gap-1 text-[10px]" style={{ color: catConfig?.color || '#A8A29E' }}>
              <CatIcon size={10} /> {challenge.category}
            </span>
          </div>

          <button
            onClick={() => onToggle(challenge.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all tap-bounce ${
              joined
                ? 'bg-vf-accent/15 text-vf-accent border border-vf-accent/20'
                : 'bg-vf-surface3 text-vf-text border border-white/[0.04]'
            }`}
          >
            {joined ? 'Joined' : 'Join'}
          </button>
        </div>

        {/* Reward & Friends */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
          <div className="flex items-center gap-1.5 text-[10px] text-vf-dim">
            <Award size={10} className="text-vf-accent" />
            <span>{challenge.reward}</span>
          </div>
          {challenge.friendsJoined > 0 && (
            <span className="text-[10px] text-vf-social">
              {challenge.friendsJoined} of your friends joined
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ── Featured Challenge Card ──
function FeaturedChallengeCard({ challenge, joined, onToggle }) {
  const progressPct = Math.min((challenge.currentProgress / challenge.goal) * 100, 100)

  return (
    <motion.div variants={staggerItem} className="relative overflow-hidden rounded-[20px]">
      {/* Gradient Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${challenge.color}18, ${challenge.color}08, transparent)`,
        }}
      />
      <div className="absolute inset-0 border rounded-[20px]" style={{ borderColor: `${challenge.color}30` }} />

      <div className="relative p-5">
        <div className="flex items-center gap-2 mb-2">
          <Star size={12} style={{ color: challenge.color }} />
          <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: challenge.color }}>
            Weekly Featured Challenge
          </span>
        </div>

        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${challenge.color}20` }}
          >
            <challenge.icon size={28} style={{ color: challenge.color }} />
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-display font-black text-vf-text mb-1">{challenge.name}</h3>
            <p className="text-xs text-vf-dim leading-relaxed">{challenge.description}</p>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-vf-secondary font-bold">
              {challenge.currentProgress.toLocaleString()} / {challenge.goal.toLocaleString()} lbs
            </span>
            <span className="text-xs font-mono font-bold" style={{ color: challenge.color }}>
              {Math.round(progressPct)}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-vf-surface3 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${challenge.color}, ${challenge.color}CC)` }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-vf-dim">
            <Users size={12} /> {challenge.participants.toLocaleString()} participants
          </div>
          <div className="flex items-center gap-1.5 text-xs text-vf-dim">
            <Clock size={12} /> {challenge.timeRemaining} left
          </div>
          <span
            className="px-2 py-0.5 rounded-full text-[10px] font-bold"
            style={{ color: difficultyConfig[challenge.difficulty].color, backgroundColor: difficultyConfig[challenge.difficulty].bg }}
          >
            {challenge.difficulty}
          </span>
        </div>

        {/* Bottom Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] text-vf-dim">
            <Award size={12} className="text-vf-accent" />
            {challenge.reward}
          </div>
          <button
            onClick={() => onToggle(challenge.id)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all tap-bounce ${
              joined
                ? 'text-vf-accent border border-vf-accent/30'
                : 'text-vf-bg border border-transparent'
            }`}
            style={!joined ? { background: challenge.color } : { backgroundColor: `${challenge.color}15` }}
          >
            {joined ? 'Joined' : 'Join Challenge'}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

// ── Podium Component for Top 3 ──
function Podium({ top3, scoreKey, formatScore }) {
  if (top3.length < 3) return null

  const podiumOrder = [top3[1], top3[0], top3[2]]
  const podiumHeights = [88, 112, 72]
  const podiumRanks = [2, 1, 3]

  return (
    <motion.div variants={staggerItem} className="flex items-end justify-center gap-3 pt-4 pb-2">
      {podiumOrder.map((user, index) => {
        const rank = podiumRanks[index]
        const medalColor = rankMedalColors[rank - 1]
        return (
          <div key={user.id} className="flex flex-col items-center gap-2" style={{ width: rank === 1 ? 100 : 80 }}>
            {/* Avatar */}
            <div className="relative">
              <div
                className="rounded-full p-[2px]"
                style={{
                  background: `linear-gradient(135deg, ${medalColor}, ${medalColor}88)`,
                  width: rank === 1 ? 52 : 44,
                  height: rank === 1 ? 52 : 44,
                }}
              >
                <div className="w-full h-full rounded-full bg-vf-surface2 flex items-center justify-center border-2 border-vf-bg">
                  <span className={`font-bold text-vf-text ${rank === 1 ? 'text-sm' : 'text-xs'}`}>
                    {user.avatar}
                  </span>
                </div>
              </div>
              {rank === 1 && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2">
                  <Crown size={14} style={{ color: medalColor }} fill={medalColor} />
                </div>
              )}
            </div>

            <span className={`text-xs font-bold text-vf-text text-center truncate w-full ${user.isYou ? 'text-vf-accent' : ''}`}>
              {user.name}
            </span>

            {/* Podium Block */}
            <div
              className="w-full rounded-t-xl flex flex-col items-center justify-start pt-3"
              style={{
                height: podiumHeights[index],
                background: `linear-gradient(180deg, ${medalColor}20, ${medalColor}08)`,
                borderTop: `2px solid ${medalColor}40`,
              }}
            >
              <span className="text-lg font-display font-black" style={{ color: medalColor }}>
                {rank}
              </span>
              <span className="text-[10px] font-mono font-bold text-vf-dim mt-1">
                {formatScore(user[scoreKey])}
              </span>
            </div>
          </div>
        )
      })}
    </motion.div>
  )
}

// ── Achievement Card Component ──
function AchievementCard({ achievement }) {
  const IconComponent = iconMap[achievement.icon] || Target
  const catConfig = achievementCategoryConfig[achievement.category]
  const progressPct = Math.round(achievement.progress * 100)

  return (
    <motion.div
      variants={staggerItem}
      className={`crystal-card overflow-hidden relative ${!achievement.unlocked ? 'opacity-50' : ''}`}
    >
      {achievement.unlocked && (
        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ backgroundColor: achievement.color }} />
      )}

      <div className="p-3.5">
        <div className="flex items-start justify-between mb-2.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              backgroundColor: achievement.unlocked ? `${achievement.color}18` : 'rgba(120,113,108,0.1)',
            }}
          >
            {achievement.unlocked ? (
              <IconComponent size={18} style={{ color: achievement.color }} />
            ) : (
              <Lock size={16} className="text-vf-muted" />
            )}
          </div>

          {achievement.unlocked && (
            <div className="w-5 h-5 rounded-full bg-vf-success/20 flex items-center justify-center">
              <Check size={10} className="text-vf-success" />
            </div>
          )}
        </div>

        <h4 className="text-xs font-bold text-vf-text mb-0.5 truncate">{achievement.name}</h4>
        <p className="text-[10px] text-vf-dim leading-relaxed mb-2.5 line-clamp-2">{achievement.description}</p>

        {/* Category Badge */}
        <div className="mb-2.5">
          <span
            className="px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider"
            style={{
              color: catConfig?.color || '#A8A29E',
              backgroundColor: `${catConfig?.color || '#A8A29E'}15`,
            }}
          >
            {catConfig?.label || achievement.category}
          </span>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-[9px] text-vf-muted">{achievement.requirement}</span>
            <span
              className="text-[9px] font-mono font-bold"
              style={{ color: achievement.unlocked ? achievement.color : '#78716C' }}
            >
              {progressPct}%
            </span>
          </div>
          <div className="h-1 rounded-full bg-vf-surface3 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progressPct}%`,
                backgroundColor: achievement.unlocked ? achievement.color : '#78716C',
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════
// ── Main SocialScreen Component ──
// ═══════════════════════════════════════════
export default function SocialScreen() {
  const {
    socialPosts, addPost, toggleLike, postLikes, user,
    toggleJoinChallenge, joinedChallenges,
    getAchievements, getWeeklyVolume, getWellnessScore,
    personalRecords,
    postComments, addComment,
    postReactions, addReaction,
    addToast,
  } = useStore()

  const [view, setView] = useState('feed')
  const [newPostText, setNewPostText] = useState('')
  const [selectedImage, setSelectedImage] = useState(null)
  const [rankCategory, setRankCategory] = useState('Volume')
  const [rankPeriod, setRankPeriod] = useState('Weekly')

  const achievements = useMemo(() => getAchievements(), [getAchievements])

  // Compute user stats for leaderboard
  const weeklyVolume = useMemo(() => getWeeklyVolume(), [getWeeklyVolume])
  const wellnessScore = useMemo(() => getWellnessScore(), [getWellnessScore])
  const prCount = Object.keys(personalRecords).length

  // Build leaderboard with real user data injected
  const leaderboard = useMemo(() => {
    const scoreKeyMap = { Volume: 'volume', Streak: 'streak', Wellness: 'wellness', PRs: 'prs' }
    const scoreKey = scoreKeyMap[rankCategory]

    const withUserData = leaderboardUsers.map(u => {
      if (u.isYou) {
        return {
          ...u,
          avatar: user.avatar,
          volume: weeklyVolume,
          streak: user.streak,
          wellness: wellnessScore,
          prs: prCount,
        }
      }
      return u
    })

    return withUserData.sort((a, b) => b[scoreKey] - a[scoreKey]).map((u, i) => ({ ...u, rank: i + 1 }))
  }, [rankCategory, user, weeklyVolume, wellnessScore, prCount])

  // Achievement summary
  const achievementSummary = useMemo(() => {
    const unlocked = achievements.filter(a => a.unlocked).length
    const total = achievements.length

    const categories = {}
    achievements.forEach(a => {
      if (!categories[a.category]) categories[a.category] = { total: 0, unlocked: 0 }
      categories[a.category].total++
      if (a.unlocked) categories[a.category].unlocked++
    })

    return { unlocked, total, categories }
  }, [achievements])

  const handlePost = () => {
    if (!newPostText.trim() && !selectedImage) return
    addPost({
      content: newPostText,
      type: 'progress',
      imageUrl: selectedImage || undefined,
    })
    setNewPostText('')
    setSelectedImage(null)
  }

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    // Compress image to stay within localStorage limits
    const reader = new FileReader()
    reader.onload = (ev) => {
      const img = new window.Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const maxW = 400
        const scale = Math.min(1, maxW / img.width)
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        setSelectedImage(canvas.toDataURL('image/jpeg', 0.6))
      }
      img.src = ev.target.result
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleShare = async (post) => {
    const shareText = `${post.user} on VitalForge: "${post.content}"`
    if (navigator.share) {
      try { await navigator.share({ title: 'VitalForge', text: shareText }) } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(shareText)
        addToast('Copied to clipboard!', 'success')
      } catch { addToast('Could not share', 'error') }
    }
  }

  const formatScore = (val, category) => {
    if (category === 'Volume' || (!category && rankCategory === 'Volume')) {
      return `${val.toLocaleString()} lbs`
    }
    if (category === 'Streak' || (!category && rankCategory === 'Streak')) {
      return `${val} days`
    }
    if (category === 'Wellness' || (!category && rankCategory === 'Wellness')) {
      return `${val}/100`
    }
    if (category === 'PRs' || (!category && rankCategory === 'PRs')) {
      return `${val} PRs`
    }
    return `${val}`
  }

  const scoreKeyMap = { Volume: 'volume', Streak: 'streak', Wellness: 'wellness', PRs: 'prs' }
  const currentScoreKey = scoreKeyMap[rankCategory]

  const tabs = ['feed', 'challenges', 'ranks', 'achievements']

  const featuredChallenge = challengesData.find(c => c.featured)
  const regularChallenges = challengesData.filter(c => !c.featured)

  return (
    <motion.div className="space-y-4 pb-24" variants={staggerContainer} initial="hidden" animate="show">

      {/* Header + Tabs */}
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <h1 className="text-2xl font-display font-black text-vf-text">Community</h1>
        <div className="flex gap-0.5 p-1 rounded-2xl bg-vf-surface1/60 border border-white/[0.04]">
          {tabs.map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-2.5 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                view === v
                  ? 'bg-vf-social/15 text-vf-social border border-vf-social/20'
                  : 'text-vf-muted'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">

        {/* ═══ FEED TAB ═══ */}
        {view === 'feed' && (
          <motion.div
            key="feed"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Create Post */}
            <motion.div variants={staggerItem} className="crystal-card p-3">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-vf-accent to-vf-accentBr p-[2px] shrink-0">
                  <div className="w-full h-full rounded-full bg-vf-surface2 border-2 border-vf-bg flex items-center justify-center">
                    <span className="text-[10px] font-bold text-vf-text">{user.avatar}</span>
                  </div>
                </div>
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    value={newPostText}
                    onChange={e => setNewPostText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handlePost()}
                    placeholder="Share your progress..."
                    className="flex-1 bg-transparent text-sm text-vf-text outline-none placeholder:text-vf-muted"
                  />
                  <label className="w-9 h-9 rounded-xl bg-vf-surface2 flex items-center justify-center cursor-pointer shrink-0">
                    <ImageIcon size={14} className="text-vf-dim" />
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageSelect} />
                  </label>
                  <button
                    onClick={handlePost}
                    disabled={!newPostText.trim() && !selectedImage}
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all tap-bounce shrink-0 ${
                      (newPostText.trim() || selectedImage) ? 'bg-vf-accent text-vf-bg' : 'bg-vf-surface2 text-vf-dim'
                    }`}
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
              {selectedImage && (
                <div className="relative mt-3 ml-[52px]">
                  <img src={selectedImage} className="w-full h-32 object-cover rounded-xl" alt="" />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center"
                  >
                    <X size={12} className="text-white" />
                  </button>
                </div>
              )}
            </motion.div>

            {/* Posts */}
            {socialPosts.map(post => (
              <PostCard
                key={post.id}
                post={post}
                isLiked={postLikes[post.id]}
                onLike={toggleLike}
                comments={postComments[post.id]}
                onComment={addComment}
                reactions={postReactions[post.id]}
                onReaction={addReaction}
                onShare={handleShare}
              />
            ))}
          </motion.div>
        )}

        {/* ═══ CHALLENGES TAB ═══ */}
        {view === 'challenges' && (
          <motion.div
            key="challenges"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Featured Challenge */}
            {featuredChallenge && (
              <FeaturedChallengeCard
                challenge={featuredChallenge}
                joined={joinedChallenges.includes(featuredChallenge.id)}
                onToggle={toggleJoinChallenge}
              />
            )}

            {/* Active Challenges Header */}
            <motion.div variants={staggerItem} className="flex items-center justify-between">
              <h2 className="text-sm font-display font-bold text-vf-text">Active Challenges</h2>
              <span className="text-[10px] text-vf-muted font-bold">{regularChallenges.length} available</span>
            </motion.div>

            {/* Challenge Cards */}
            {regularChallenges.map(challenge => (
              <ChallengeCard
                key={challenge.id}
                challenge={challenge}
                joined={joinedChallenges.includes(challenge.id)}
                onToggle={toggleJoinChallenge}
              />
            ))}
          </motion.div>
        )}

        {/* ═══ RANKS TAB ═══ */}
        {view === 'ranks' && (
          <motion.div
            key="ranks"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Period Toggle */}
            <motion.div variants={staggerItem} className="flex items-center justify-center gap-1">
              {['Weekly', 'Monthly', 'All-time'].map(period => (
                <button
                  key={period}
                  onClick={() => setRankPeriod(period)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all ${
                    rankPeriod === period
                      ? 'bg-vf-accent/15 text-vf-accent border border-vf-accent/20'
                      : 'text-vf-muted'
                  }`}
                >
                  {period}
                </button>
              ))}
            </motion.div>

            {/* Category Selector */}
            <motion.div variants={staggerItem} className="flex gap-2">
              {['Volume', 'Streak', 'Wellness', 'PRs'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setRankCategory(cat)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all tap-bounce ${
                    rankCategory === cat
                      ? 'bg-vf-social/15 text-vf-social border border-vf-social/20'
                      : 'bg-vf-surface1 text-vf-muted border border-white/[0.04]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>

            {/* Podium */}
            {leaderboard.length >= 3 && (
              <Podium
                top3={leaderboard.slice(0, 3)}
                scoreKey={currentScoreKey}
                formatScore={(val) => formatScore(val)}
              />
            )}

            {/* Full Leaderboard */}
            <motion.div variants={staggerItem} className="space-y-2">
              {leaderboard.map((entry) => (
                <motion.div
                  key={entry.id}
                  variants={staggerItem}
                  className={`crystal-card p-3.5 flex items-center justify-between ${
                    entry.isYou ? 'border border-vf-accent/25' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Rank Number */}
                    <div className="w-7 text-center">
                      {entry.rank <= 3 ? (
                        <span
                          className="text-base font-display font-black"
                          style={{ color: rankMedalColors[entry.rank - 1] }}
                        >
                          {entry.rank}
                        </span>
                      ) : (
                        <span className="text-sm font-mono font-bold text-vf-dim">{entry.rank}</span>
                      )}
                    </div>

                    {/* Avatar */}
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        entry.isYou ? 'bg-vf-accent/15 border border-vf-accent/30' : 'bg-vf-surface2'
                      }`}
                    >
                      <span className={`text-[10px] font-bold ${entry.isYou ? 'text-vf-accent' : 'text-vf-text'}`}>
                        {entry.avatar}
                      </span>
                    </div>

                    {/* Name */}
                    <div>
                      <span className={`text-sm font-bold ${entry.isYou ? 'text-vf-accent' : 'text-vf-text'}`}>
                        {entry.name}
                      </span>
                      {entry.isYou && (
                        <div className="text-[9px] text-vf-accent/70 font-bold">That is you</div>
                      )}
                    </div>
                  </div>

                  {/* Score */}
                  <span
                    className="text-sm font-mono font-bold"
                    style={{ color: entry.rank <= 3 ? rankMedalColors[entry.rank - 1] : (entry.isYou ? '#E8B86D' : '#A8A29E') }}
                  >
                    {formatScore(entry[currentScoreKey])}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* ═══ ACHIEVEMENTS TAB ═══ */}
        {view === 'achievements' && (
          <motion.div
            key="achievements"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Summary Card */}
            <motion.div variants={staggerItem} className="crystal-card p-5">
              <div className="flex items-center gap-5">
                <ProgressRing
                  value={achievementSummary.unlocked}
                  max={achievementSummary.total}
                  size={72}
                  strokeWidth={6}
                  color="#E8B86D"
                  secondaryColor="#C9A0DC"
                >
                  <div className="text-center">
                    <div className="text-base font-display font-black text-vf-text">
                      {achievementSummary.unlocked}
                    </div>
                    <div className="text-[8px] text-vf-muted font-bold">/ {achievementSummary.total}</div>
                  </div>
                </ProgressRing>

                <div className="flex-1">
                  <h3 className="text-sm font-display font-bold text-vf-text mb-2">Achievements Unlocked</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {Object.entries(achievementSummary.categories).map(([cat, data]) => {
                      const catConf = achievementCategoryConfig[cat]
                      return (
                        <div key={cat} className="flex items-center gap-1.5">
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: catConf?.color || '#A8A29E' }}
                          />
                          <span className="text-[10px] text-vf-dim">
                            {catConf?.label || cat}: <span className="font-mono font-bold text-vf-secondary">{data.unlocked}/{data.total}</span>
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Achievement Grid */}
            <div className="grid grid-cols-2 gap-3">
              {achievements.map(achievement => (
                <AchievementCard key={achievement.id} achievement={achievement} />
              ))}
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </motion.div>
  )
}
