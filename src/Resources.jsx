import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BookmarkCheck, Bookmark, ArrowRight, TrendingUp, Users, FileText, Play, ChevronRight, Star, Send, Mail, Zap, Target, BarChart2, PenTool, Megaphone, Globe } from 'lucide-react';
import './Resources.css';

// ── TOPIC DATA ────────────────────────────────────────────────────────────────
const topics = [
  { id: 'seo', icon: Globe, label: 'SEO & Search', color: '#ff6b35', bg: '#FFF4ED', count: 42 },
  { id: 'ads', icon: Target, label: 'Performance Ads', color: '#2d8659', bg: '#EDF7F6', count: 38 },
  { id: 'content', icon: PenTool, label: 'Content & Copy', color: '#7C3AED', bg: '#F5F3FF', count: 29 },
  { id: 'social', icon: Megaphone, label: 'Social Media', color: '#0ea5e9', bg: '#F0F9FF', count: 24 },
  { id: 'analytics', icon: BarChart2, label: 'Analytics & Data', color: '#16a34a', bg: '#F0FDF4', count: 19 },
  { id: 'growth', icon: TrendingUp, label: 'Growth Strategy', color: '#d97706', bg: '#FFFBEB', count: 33 },
];

// ── RESOURCES DATA ────────────────────────────────────────────────────────────
const allResources = [
  { id: 1, type: 'Guide', topic: 'seo', title: 'Technical SEO Playbook for Indian Startups', desc: 'Core Web Vitals, structured data, and crawl budget — all explained in plain English for fast-moving teams.', readTime: '10 min', author: 'Arjun Mehta', avatar: 'https://i.pravatar.cc/80?img=11', image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80' },
  { id: 2, type: 'Template', topic: 'ads', title: 'Meta Ads Campaign Budget Planner', desc: 'A structured spreadsheet to plan, allocate, and review your Meta ad spend across campaigns and ad sets.', readTime: 'Download', author: 'Sneha Kapoor', avatar: 'https://i.pravatar.cc/80?img=47', image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=600&q=80' },
  { id: 3, type: 'Case Study', topic: 'growth', title: 'How a Fintech Startup Grew MQLs by 220%', desc: 'A full breakdown of the ABM campaigns, nurture sequences, and landing page tests that moved the needle.', readTime: '14 min', author: 'Karan Singh', avatar: 'https://i.pravatar.cc/80?img=13', image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=600&q=80' },
  { id: 4, type: 'Guide', topic: 'content', title: 'The Long-Form Content Framework That Ranks', desc: 'How to structure pillar pages, cluster articles, and internal links to dominate topic clusters in 2026.', readTime: '8 min', author: 'Ritika Sharma', avatar: 'https://i.pravatar.cc/80?img=44', image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80' },
  { id: 5, type: 'Video', topic: 'analytics', title: 'GA4 Ecommerce Tracking: Full Setup Walkthrough', desc: 'Watch a screen-by-screen GA4 configuration for D2C brands — from data layer to custom reports.', readTime: '18 min', author: 'Vikram Das', avatar: 'https://i.pravatar.cc/80?img=15', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80' },
  { id: 6, type: 'Template', topic: 'social', title: 'LinkedIn B2B Content Calendar (90 Days)', desc: 'A ready-to-use posting schedule with hooks, post formats, and engagement prompts for B2B founders.', readTime: 'Download', author: 'Priya Iyer', avatar: 'https://i.pravatar.cc/80?img=49', image: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&w=600&q=80' },
  { id: 7, type: 'Guide', topic: 'ads', title: 'Google Ads Quality Score Optimization Guide', desc: 'Lift your QS from 4 to 8+ and watch your CPC drop. Covers ad copy, landing pages, and account structure.', readTime: '12 min', author: 'Arjun Mehta', avatar: 'https://i.pravatar.cc/80?img=11', image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=600&q=80' },
  { id: 8, type: 'Case Study', topic: 'content', title: 'How We Drove 80k Monthly Organic Visits in 6 Months', desc: 'The editorial calendar, content types, and distribution strategy behind a high-traffic content program.', readTime: '16 min', author: 'Ritika Sharma', avatar: 'https://i.pravatar.cc/80?img=44', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80' },
  { id: 9, type: 'Guide', topic: 'growth', title: 'Retention Marketing: Bringing Back Churned Users', desc: 'Win-back email flows, push notifications, and re-engagement ad sequences with real performance benchmarks.', readTime: '9 min', author: 'Karan Singh', avatar: 'https://i.pravatar.cc/80?img=13', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80' },
];

// ── TRENDING DATA ─────────────────────────────────────────────────────────────
const trending = [
  { id: 't1', label: 'TRENDING', type: 'Case Study', title: 'Zero to ₹1Cr ARR: The Growth Stack Decoded', desc: 'What tools, channels, and processes a SaaS startup actually used — no fluff, all data.', readTime: '20 min', views: '12.4k', image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=600&q=80' },
  { id: 't2', label: 'NEW', type: 'Guide', title: 'Hiring Your First Marketing Manager: Red Flags & Signals', desc: 'Interview questions, portfolio checks, and a trial-project template to avoid costly mis-hires.', readTime: '7 min', views: '8.1k', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80' },
  { id: 't3', label: 'POPULAR', type: 'Template', title: 'Competitive Audit Spreadsheet (Instant Download)', desc: 'Map competitor SEO, ads, content, and social in one structured workbook. Updated for 2026.', readTime: 'Free', views: '19.7k', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80' },
];

// ── EXPERTS DATA ──────────────────────────────────────────────────────────────
const experts = [
  { id: 'e1', name: 'Arjun Mehta', role: 'SEO & Technical Growth', rating: 4.9, projects: 84, skills: ['Core Web Vitals', 'Link Building', 'Keyword Research'], avatar: 'https://i.pravatar.cc/150?img=11' },
  { id: 'e2', name: 'Sneha Kapoor', role: 'Paid Media Strategist', rating: 4.8, projects: 67, skills: ['Meta Ads', 'Google PMax', 'Creative Strategy'], avatar: 'https://i.pravatar.cc/150?img=47', featured: true },
  { id: 'e3', name: 'Ritika Sharma', role: 'Content & Brand Lead', rating: 4.9, projects: 93, skills: ['Content Strategy', 'SEO Writing', 'Brand Voice'], avatar: 'https://i.pravatar.cc/150?img=44' },
];

const FILTERS = ['All', 'Guide', 'Case Study', 'Template', 'Video'];
const SEARCH_HINTS = ['technical SEO...', 'Meta Ads...', 'content strategy...', 'GA4 setup...', 'growth hacks...'];

// ── COMPONENT ─────────────────────────────────────────────────────────────────
export default function Resources() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeTopic, setActiveTopic] = useState(null);
  const [bookmarks, setBookmarks] = useState(new Set());
  const [hintIdx, setHintIdx] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);
  const inputRef = useRef(null);

  // Rotating placeholder hint
  useEffect(() => {
    const timer = setInterval(() => {
      setHintVisible(false);
      setTimeout(() => { setHintIdx(i => (i + 1) % SEARCH_HINTS.length); setHintVisible(true); }, 300);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const toggleBookmark = id => setBookmarks(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const filtered = allResources.filter(r => {
    const matchType = activeFilter === 'All' || r.type === activeFilter;
    const matchTopic = !activeTopic || r.topic === activeTopic;
    const q = query.toLowerCase();
    const matchQ = !q || r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.type.toLowerCase().includes(q);
    return matchType && matchTopic && matchQ;
  });

  const handleTopicClick = id => setActiveTopic(prev => prev === id ? null : id);

  return (
    <div className="rp-root">

      {/* ── NAVBAR ── */}
      <header className="rp-nav">
        <div className="rp-nav-inner">
          <a href="#" className="rp-logo"><img src="logo.png" alt="MarTechAdda" /></a>
          <nav className="rp-links">
            <a href="#">Home</a>
            <a href="#">Experts</a>
            <a href="#" className="active">Resources</a>
          </nav>
          <div className="rp-nav-ctas">
            <a href="#" className="btn-primary-sm">Login</a>
          </div>
        </div>
      </header>

      {/* ── INTERACTIVE HERO (Split Layout with floating cards) ── */}
      <section className="rp-hero">
        <div className="hero-bg-dots" />

        <div className="rp-hero-split">
          {/* Left: Text */}
          <motion.div className="hero-left" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <span className="hero-eyebrow">📚 Free Marketing Resources</span>
            <h1 className="hero-title">The Knowledge Hub for <span className="hero-title-accent">Smarter Marketing</span></h1>
            <p className="hero-subtitle">Guides, templates & case studies built for Indian marketers and growth teams — all free, all practical.</p>

            {/* Search Bar */}
            <div className="hero-search-bar">
              <Search size={20} className="search-icon-hero" />
              <input ref={inputRef} type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="" className="hero-search-input" />
              {!query && <span className={`search-hint ${hintVisible ? 'visible' : ''}`}>Try searching for {SEARCH_HINTS[hintIdx]}</span>}
              {query && <button className="search-clear-btn" onClick={() => setQuery('')}>✕</button>}
              <button className="btn-search-go">Search</button>
            </div>

            {/* Stats Row */}
            <div className="hero-stats-row">
              <div className="hero-stat"><span className="hs-num">200+</span><span className="hs-label">Resources</span></div>
              <span className="hs-divider" />
              <div className="hero-stat"><span className="hs-num">50k+</span><span className="hs-label">Monthly Readers</span></div>
              <span className="hs-divider" />
              <div className="hero-stat"><span className="hs-num">40+</span><span className="hs-label">Expert Authors</span></div>
            </div>
          </motion.div>

          {/* Right: Floating Preview Cards */}
          <div className="hero-right">
            <motion.div className="float-card fc-1" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=300&q=80" alt="" />
              <div className="fc-text"><span className="fc-tag">Guide</span><span className="fc-title">SEO Playbook</span></div>
            </motion.div>
            <motion.div className="float-card fc-2" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=300&q=80" alt="" />
              <div className="fc-text"><span className="fc-tag">Case Study</span><span className="fc-title">220% MQL Growth</span></div>
            </motion.div>
            <motion.div className="float-card fc-3" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=300&q=80" alt="" />
              <div className="fc-text"><span className="fc-tag">Video</span><span className="fc-title">GA4 Full Setup</span></div>
            </motion.div>
            {/* Floating stat pill */}
            <motion.div className="float-stat-pill" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 }}>
              <TrendingUp size={16} /> <span>+42% readers this month</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TRENDING THIS WEEK ── */}
      <section className="rp-section">
        <div className="rp-container">
          <div className="section-label-row">
            <Zap size={18} className="section-label-icon" />
            <span className="section-label">Trending This Week</span>
          </div>
          <div className="trending-grid">
            {trending.map((item, i) => (
              <motion.div key={item.id} className="trend-card" whileHover={{ y: -6 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="trend-card-image"><img src={item.image} alt={item.title} /></div>
                <div className="trend-card-body">
                  <div className="trend-meta-row">
                    <span className="trend-label-pill">{item.label}</span>
                    <span className="trend-type">{item.type}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="trend-footer">
                    <span>{item.readTime} read</span>
                    <span>{item.views} views</span>
                    <a href="#" className="trend-read-link">Read <ArrowRight size={14} /></a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BROWSE BY TOPIC (Icon Cards) ── */}
      <section className="rp-section rp-section-tinted">
        <div className="rp-container">
          <div className="section-label-row">
            <FileText size={18} className="section-label-icon" />
            <span className="section-label">Browse by Topic</span>
          </div>
          <div className="topic-icon-grid">
            {topics.map((t, i) => {
              const Icon = t.icon;
              return (
                <motion.button
                  key={t.id}
                  className={`topic-icon-card ${activeTopic === t.id ? 'topic-icon-card-active' : ''}`}
                  style={activeTopic === t.id ? { borderColor: t.color, boxShadow: `0 0 0 3px ${t.bg}` } : {}}
                  onClick={() => handleTopicClick(t.id)}
                  whileHover={{ y: -4 }}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <div className="topic-icon-circle" style={{ background: t.bg, color: t.color }}>
                    <Icon size={22} />
                  </div>
                  <span className="topic-icon-label">{t.label}</span>
                  <span className="topic-icon-count">{t.count} resources</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ALL RESOURCES ── */}
      <section id="resources" className="rp-section">
        <div className="rp-container">
          <div className="dir-top-row">
            <div>
              <h2 className="dir-heading">All Resources</h2>
              <p className="dir-sub">{filtered.length} resource{filtered.length !== 1 ? 's' : ''} {activeTopic || query ? 'found' : 'available'}</p>
            </div>
            <div className="dir-filter-pills">
              {FILTERS.map(f => (
                <button key={f} className={`filter-pill ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>{f}</button>
              ))}
            </div>
          </div>

          <div className="resources-grid">
            <AnimatePresence mode="popLayout">
              {filtered.map(r => (
                <motion.div key={r.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="res-card">
                  <div className="res-card-top">
                    <img src={r.image} alt={r.title} className="res-card-img" />
                    <span className="res-card-type">{r.type}</span>
                    <button className={`btn-bookmark ${bookmarks.has(r.id) ? 'active' : ''}`} onClick={() => toggleBookmark(r.id)}>
                      {bookmarks.has(r.id) ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                    </button>
                  </div>
                  <div className="res-card-body">
                    <h3>{r.title}</h3>
                    <p>{r.desc}</p>
                    <div className="res-card-footer">
                      <div className="res-author">
                        <img src={r.avatar} alt={r.author} />
                        <span>{r.author}</span>
                      </div>
                      <span className="res-read-time">{r.readTime}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filtered.length === 0 && (
              <div className="empty-state">
                <Search size={36} />
                <h3>No resources found</h3>
                <p>Try a different search term or clear your filters.</p>
                <button className="btn-reset" onClick={() => { setQuery(''); setActiveFilter('All'); setActiveTopic(null); }}>Clear All Filters</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── EXPERTS SPOTLIGHT ── */}
      <section className="rp-section rp-section-tinted">
        <div className="rp-container">
          <div className="section-label-row">
            <Users size={18} className="section-label-icon" />
            <span className="section-label">Expert Contributors</span>
          </div>
          <div className="experts-grid">
            {experts.map(e => (
              <motion.div key={e.id} className={`expert-card ${e.featured ? 'expert-featured' : ''}`} whileHover={{ y: -4 }}>
                {e.featured && <div className="expert-featured-badge">⭐ Top Contributor</div>}
                <img src={e.avatar} alt={e.name} className="expert-avatar" />
                <h3>{e.name}</h3>
                <p className="expert-role">{e.role}</p>
                <div className="expert-rating-row">
                  <Star size={14} className="star-icon" />
                  <span>{e.rating}</span>
                  <span className="expert-projects">· {e.projects} projects</span>
                </div>
                <div className="expert-skills">
                  {e.skills.map(s => <span key={s} className="expert-skill">{s}</span>)}
                </div>
                <button className="btn-connect">View Profile <ChevronRight size={14} /></button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="rp-section">
        <div className="rp-container">
          <div className="newsletter-card">
            <div className="nl-bg-glow" />
            <div className="nl-content">
              <span className="nl-badge">📬 Weekly Digest</span>
              <h2>Get the Best Resources in Your Inbox</h2>
              <p>Every Tuesday — one curated guide, one expert template, and one case study worth your time.</p>
              <form className="nl-form" onSubmit={e => e.preventDefault()}>
                <div className="nl-input-wrap">
                  <Mail size={17} />
                  <input type="email" placeholder="Your email address" required />
                </div>
                <button type="submit" className="btn-nl-submit"><Send size={15} /> Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="rp-footer">
        <div className="rp-container">
          <img src="logo.png" alt="MarTechAdda" className="footer-logo" />
          <div className="footer-links">
            <a href="#">Home</a><a href="#">Experts</a><a href="#">Resources</a><a href="#">Privacy</a><a href="#">Terms</a>
          </div>
          <p className="footer-copy">© 2026 MarTechAdda. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
