import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../hooks/useStore'
import {
  Heart, MessageCircle, Share2, Trophy, Medal, Award,
  Beef, Ban, Footprints, Dumbbell, TrendingUp, TrendingDown,
  Users, Flame, Crown, Star, Sparkles,
} from 'lucide-react'
import { staggerContainer, staggerItem, SPRING_SMOOTH } from '../lib/animations'

const challenges = [
  { name: '30-Day Protein Challenge', participants: 1247, daysLeft: 18, Icon: Beef, progress: 40, color: '#FF6B35' },
  { name: 'Smoke-Free Warriors', participants: 892, daysLeft: 24, Icon: Ban, progress: 20, color: '#FF3366' },
  { name: '10K Steps Daily', participants: 3421, daysLeft: 12, Icon: Footprints, progress: 60, color: '#8B5CF6' },
  { name: 'Lean Bulk Crew', participants: 756, daysLeft: 45, Icon: Dumbbell, progress: 25, color: '#00E5A0' },
]

function getTimeAgo(timestamp) {
  const diff = Date.now() - timestamp
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h`
  return `${Math.floor(hrs / 24)}d`
}

const postTypeConfig = {
  pr: { color: 'bg-vf-gold/12 text-vf-gold border-vf-gold/20', Icon: Trophy, label: 'PR' },
  progress: { color: 'bg-vf-accent/12 text-vf-accent border-vf-accent/20', Icon: TrendingUp, label: 'Progress' },
  milestone: { color: 'bg-vf-purple/12 text-vf-purple border-vf-purple/20', Icon: Award, label: 'Milestone' },
  workout: { color: 'bg-vf-blue/12 text-vf-blue border-vf-blue/20', Icon: Dumbbell, label: 'Workout' },
  insight: { color: 'bg-vf-cyan/12 text-vf-cyan border-vf-cyan/20', Icon: Sparkles, label: 'Insight' },
}

function PostCard({ post }) {
  const { postLikes, togglePostLike } = useStore()
  const liked = !!postLikes[post.id]
  const typeConf = postTypeConfig[post.type] || postTypeConfig.workout
  const TypeIcon = typeConf.Icon

  return (
    <motion.div variants={staggerItem} className="glass-card overflow-hidden">
      <div className="p-4 pb-0">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vf-accent/30 to-vf-purple/30 border border-vf-border/30 flex items-center justify-center text-xs font-bold text-vf-text">
            {post.avatar}
          </div>
          <div className="flex-1">
            <div className="text-sm font-display font-bold text-vf-text">{post.user}</div>
            <div className="text-[10px] text-vf-muted">{getTimeAgo(post.createdAt)} ago</div>
          </div>
          <span className={`pill-tag flex items-center gap-1 border ${typeConf.color}`}>
            <TypeIcon size={10} />
            {typeConf.label}
          </span>
        </div>
        <p className="text-sm text-vf-dim leading-relaxed">{post.content}</p>
      </div>

      {post.stats && (
        <div className="mx-4 mt-3 flex gap-3 p-2.5 rounded-xl bg-vf-bg/60 border border-vf-border/20">
          {Object.entries(post.stats).map(([key, val]) => (
            <div key={key} className="text-center flex-1">
              <div className="text-xs font-mono font-bold text-vf-text">{val}</div>
              <div className="text-[8px] text-vf-muted uppercase">{key}</div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-1 px-4 py-3 mt-2 border-t border-vf-border/20">
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={() => togglePostLike(post.id)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-vf-elevated/50 transition-colors"
          aria-label={`${liked ? 'Unlike' : 'Like'}, ${post.likes} likes`}
        >
          <motion.div animate={liked ? { scale: [1, 1.3, 1] } : {}} transition={{ duration: 0.3 }}>
            <Heart size={16} className={liked ? 'text-vf-danger fill-current' : 'text-vf-muted'} />
          </motion.div>
          <span className={`text-xs font-semibold ${liked ? 'text-vf-danger' : 'text-vf-muted'}`}>{post.likes}</span>
        </motion.button>
        <motion.button whileTap={{ scale: 0.85 }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-vf-elevated/50 transition-colors" aria-label={`${post.comments} comments`}>
          <MessageCircle size={16} className="text-vf-muted" />
          <span className="text-xs font-semibold text-vf-muted">{post.comments}</span>
        </motion.button>
        <motion.button whileTap={{ scale: 0.85 }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-vf-elevated/50 transition-colors ml-auto" aria-label="Share">
          <Share2 size={16} className="text-vf-muted" />
        </motion.button>
      </div>
    </motion.div>
  )
}

const rankIcons = [Crown, Medal, Award]
const rankColors = ['#F59E0B', '#C0C0C0', '#CD7F32']

export default function SocialScreen() {
  const { socialPosts, addSocialPost, joinedChallenges, toggleJoinChallenge, user } = useStore()
  const [view, setView] = useState('feed')
  const [postText, setPostText] = useState('')

  const handlePost = () => {
    if (postText.trim().length === 0) return
    addSocialPost(postText.trim())
    setPostText('')
  }

  const leaderboard = [
    { rank: 1, name: user.name + ' P.', score: 9420, trend: '+3', isUser: true },
    { rank: 2, name: 'Marcus J.', score: 9180, trend: '+1' },
    { rank: 3, name: 'Sarah C.', score: 8950, trend: '-1' },
    { rank: 4, name: 'Jordan K.', score: 8720, trend: '+5' },
    { rank: 5, name: 'Alex R.', score: 8540, trend: '+2' },
    { rank: 6, name: 'Priya P.', score: 8390, trend: '-2' },
  ]

  return (
    <motion.div
      className="space-y-4"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <h1 className="text-xl font-display font-black text-vf-text">Community</h1>
        <div className="flex gap-1.5">
          {['feed', 'challenges', 'ranks'].map(v => (
            <motion.button
              key={v}
              whileTap={{ scale: 0.92 }}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors ${
                view === v ? 'bg-vf-accent text-vf-bg' : 'bg-vf-card border border-vf-border text-vf-dim'
              }`}
            >
              {v}
            </motion.button>
          ))}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {view === 'feed' && (
          <motion.div key="feed" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
            <motion.div variants={staggerItem} className="glass-card p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-vf-accent to-vf-purple flex items-center justify-center text-sm font-bold text-black shrink-0">
                  {user.name?.slice(0, 2).toUpperCase() || 'U'}
                </div>
                <input
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handlePost()}
                  placeholder="Share your workout, PR, or milestone..."
                  className="flex-1 bg-vf-bg border border-vf-border rounded-xl px-3 py-2.5 text-sm text-vf-text placeholder-vf-muted focus:outline-none focus:border-vf-accent/50 transition-all"
                  aria-label="Write a post"
                />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handlePost}
                  disabled={!postText.trim()}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    postText.trim() ? 'bg-vf-accent text-vf-bg shadow-md shadow-vf-accent/20' : 'bg-vf-elevated text-vf-muted'
                  }`}
                >
                  Post
                </motion.button>
              </div>
            </motion.div>

            <motion.div className="space-y-3" variants={staggerContainer} initial="initial" animate="animate">
              {socialPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </motion.div>
          </motion.div>
        )}

        {view === 'challenges' && (
          <motion.div key="challenges" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
            <motion.div variants={staggerItem} className="glass-card p-4 border-l-2 border-l-vf-purple relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-vf-purple/[0.04] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center gap-2 mb-1 relative">
                <Flame size={14} className="text-vf-purple" />
                <span className="text-xs font-bold text-vf-purple tracking-wider">ACTIVE CHALLENGES</span>
              </div>
              <p className="text-xs text-vf-dim relative">AI-personalized challenges based on your goals and current level.</p>
            </motion.div>

            <motion.div className="space-y-3" variants={staggerContainer} initial="initial" animate="animate">
              {challenges.map((c) => {
                const joined = joinedChallenges.includes(c.name)
                const ChallengeIcon = c.Icon
                return (
                  <motion.div key={c.name} variants={staggerItem} className="glass-card p-4 card-hover relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-5" style={{ background: c.color }} />
                    <div className="flex items-center gap-3 mb-3 relative">
                      <motion.div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ background: `${c.color}15` }}
                        whileTap={{ scale: 0.9, rotate: 5 }}
                      >
                        <ChallengeIcon size={20} style={{ color: c.color }} />
                      </motion.div>
                      <div className="flex-1">
                        <div className="text-sm font-display font-bold text-vf-text">{c.name}</div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="flex items-center gap-1">
                            <Users size={10} className="text-vf-muted" />
                            <span className="text-[10px] text-vf-muted">{c.participants.toLocaleString()}</span>
                          </div>
                          <span className="text-[10px] text-vf-muted">·</span>
                          <span className="text-[10px] text-vf-muted">{c.daysLeft}d left</span>
                        </div>
                      </div>
                      {joined && <span className="pill-tag bg-vf-accent/12 text-vf-accent border border-vf-accent/20">Joined</span>}
                    </div>
                    <div className="h-1.5 rounded-full bg-vf-elevated overflow-hidden relative">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${c.color}, ${c.color}CC)` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${c.progress}%` }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[9px] text-vf-muted">{c.progress}% complete</span>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      onClick={() => toggleJoinChallenge(c.name)}
                      className={`mt-3 w-full py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                        joined
                          ? 'bg-vf-accent/10 border border-vf-accent/30 text-vf-accent'
                          : 'bg-vf-elevated border border-vf-border text-vf-accent hover:border-vf-accent/30'
                      }`}
                      aria-label={`${joined ? 'Leave' : 'Join'} ${c.name}`}
                    >
                      {joined ? <>Joined <Star size={12} className="fill-current" /></> : 'Join Challenge'}
                    </motion.button>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        )}

        {view === 'ranks' && (
          <motion.div key="ranks" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
            <motion.div variants={staggerItem} className="glass-card p-4 border-l-2 border-l-vf-gold relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-vf-gold/[0.04] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="flex items-center gap-2 mb-1 relative">
                <Trophy size={14} className="text-vf-gold" />
                <span className="text-xs font-bold text-vf-gold tracking-wider">NORMALIZED LEADERBOARD</span>
              </div>
              <p className="text-xs text-vf-dim relative">Rankings adjusted for body weight, experience, and training age.</p>
            </motion.div>

            {/* Podium */}
            <motion.div variants={staggerItem} className="flex items-end justify-center gap-3 pt-4 pb-2">
              {[1, 0, 2].map(rank => {
                const u = leaderboard[rank]
                const RankIcon = rankIcons[rank]
                const heights = ['h-24', 'h-20', 'h-16']
                const sizes = ['w-14 h-14', 'w-12 h-12', 'w-12 h-12']
                return (
                  <motion.div
                    key={rank}
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: rank * 0.1 + 0.1, ...SPRING_SMOOTH }}
                  >
                    <div className={`${sizes[rank]} rounded-full bg-gradient-to-br from-vf-accent/20 to-vf-purple/20 border-2 flex items-center justify-center text-xs font-bold text-vf-text mb-1`}
                      style={{ borderColor: rankColors[rank] }}
                    >
                      {u.name.slice(0, 2)}
                    </div>
                    <div className="text-[10px] font-bold text-vf-text mb-1 text-center">{u.name}</div>
                    <div className={`${heights[rank]} w-16 rounded-t-xl flex flex-col items-center justify-start pt-2`}
                      style={{ background: `${rankColors[rank]}15`, borderTop: `2px solid ${rankColors[rank]}40` }}
                    >
                      <RankIcon size={16} style={{ color: rankColors[rank] }} />
                      <div className="text-[10px] font-mono font-bold text-vf-text mt-1">{u.score.toLocaleString()}</div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* Full list */}
            <motion.div className="space-y-2" variants={staggerContainer} initial="initial" animate="animate">
              {leaderboard.map((u, i) => {
                const RankIcon = rankIcons[i] || null
                const isPositive = u.trend.startsWith('+')
                return (
                  <motion.div
                    key={i}
                    variants={staggerItem}
                    className={`glass-card p-4 flex items-center gap-4 ${u.isUser ? 'border border-vf-accent/20 accent-glow' : 'card-hover'}`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${i < 3 ? '' : 'bg-vf-elevated'}`}
                      style={i < 3 ? { background: `${rankColors[i]}20` } : {}}
                    >
                      {RankIcon ? (
                        <RankIcon size={20} style={{ color: rankColors[i] }} />
                      ) : (
                        <span className="text-lg font-display font-black text-vf-dim">{u.rank}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-display font-bold text-vf-text">{u.name}</span>
                        {u.isUser && <span className="pill-tag bg-vf-accent/12 text-vf-accent border border-vf-accent/20">You</span>}
                      </div>
                      <div className="text-xs font-mono text-vf-muted">{u.score.toLocaleString()} pts</div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {isPositive ? <TrendingUp size={14} className="text-vf-accent" /> : <TrendingDown size={14} className="text-vf-danger" />}
                      <span className={`text-xs font-bold ${isPositive ? 'text-vf-accent' : 'text-vf-danger'}`}>{u.trend}</span>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-24" />
    </motion.div>
  )
}
