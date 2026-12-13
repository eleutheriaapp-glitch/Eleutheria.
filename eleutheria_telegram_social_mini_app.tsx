import React, { useState, useEffect, useRef } from 'react';
import {
  Home,
  Compass,
  PlusSquare,
  Bell,
  User,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  EyeOff,
  Eye,
  Send,
  Search,
  X,
  Image as ImageIcon,
  Hash,
  Sparkles,
  Moon,
  Sun,
  CheckCircle2,
  MoreHorizontal,
  Shield,
  Flame,
  Lightbulb,
  Users,
  ChevronRight,
  SlidersHorizontal
} from 'lucide-react';

// --- Telegram WebApp SDK Simulator & Integration Hook ---
const useTelegramWebApp = () => {
  const [tgUser, setTgUser] = useState({
    id: 84920194,
    first_name: 'Aarav',
    last_name: 'Sharma',
    username: 'aarav_eth',
    is_premium: true,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  });

  const [colorScheme, setColorScheme] = useState('dark');

  useEffect(() => {
    // Check if running inside actual Telegram WebApp environment
    if (window.Telegram && window.Telegram.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      if (tg.initDataUnsafe?.user) {
        setTgUser((prev) => ({
          ...prev,
          ...tg.initDataUnsafe.user
        }));
      }
      if (tg.colorScheme) {
        setColorScheme(tg.colorScheme);
      }
    }
  }, []);

  const hapticFeedback = (style = 'light') => {
    try {
      if (window.Telegram?.WebApp?.HapticFeedback) {
        if (style === 'success' || style === 'warning' || style === 'error') {
          window.Telegram.WebApp.HapticFeedback.notificationOccurred(style);
        } else {
          window.Telegram.WebApp.HapticFeedback.impactOccurred(style);
        }
      } else if (navigator.vibrate) {
        navigator.vibrate(style === 'heavy' ? 25 : 10);
      }
    } catch (e) {
      // Fallback silently in desktop browsers
    }
  };

  return { tgUser, colorScheme, setColorScheme, hapticFeedback };
};

// --- Initial Mock Data ---
const INITIAL_STORIES = [
  {
    id: 's1',
    user: 'Maya Lin',
    username: 'mayalin_art',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    isAnonymous: false,
    viewed: false,
    slides: [
      {
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85',
        caption: 'Midnight neon walks in Shibuya ✨',
        time: '2h ago'
      },
      {
        image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=85',
        caption: 'Late night ramen stop before coding',
        time: '1h ago'
      }
    ]
  },
  {
    id: 's2',
    user: 'Ghost #409',
    username: 'anonymous',
    avatar: null,
    isAnonymous: true,
    viewed: false,
    slides: [
      {
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=85',
        caption: 'Unpopular opinion: Remote work made startups 3x faster.',
        time: '3h ago'
      }
    ]
  },
  {
    id: 's3',
    user: 'Liam Vance',
    username: 'liam_v',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    isAnonymous: false,
    viewed: false,
    slides: [
      {
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=85',
        caption: 'Morning mist over the valley 🏔️',
        time: '5h ago'
      }
    ]
  },
  {
    id: 's4',
    user: 'Elena Rostova',
    username: 'elena_design',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    isAnonymous: false,
    viewed: true,
    slides: [
      {
        image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=85',
        caption: 'New UI kit prototypes dropping soon!',
        time: '7h ago'
      }
    ]
  }
];

const COMMUNITIES = [
  { id: 'c1', name: 'Open Thoughts', tag: 'OpenThoughts', members: '42.8K', desc: 'Unfiltered ideas, philosophy & midnight confessions.', color: 'from-violet-600 to-indigo-600' },
  { id: 'c2', name: 'Visual Diary', tag: 'VisualDiary', members: '89.1K', desc: 'Street photography, minimalism & aesthetic shots.', color: 'from-amber-500 to-rose-600' },
  { id: 'c3', name: 'Builders & Founders', tag: 'TechBuilders', members: '31.4K', desc: 'Shipping products in public, TON & Web3 builders.', color: 'from-cyan-500 to-blue-600' },
  { id: 'c4', name: 'Campus Confessions', tag: 'Confessions', members: '64.2K', desc: '100% Ghost Mode friendly safe space.', color: 'from-emerald-500 to-teal-700' }
];

const INITIAL_POSTS = [
  {
    id: 'p1',
    authorName: 'Maya Lin',
    authorHandle: '@mayalin_art',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    isAnonymous: false,
    verified: true,
    community: 'VisualDiary',
    timestamp: '24m ago',
    type: 'photo',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1000&q=85',
    content: 'Golden hour hitting brutalist architecture. Sometimes silence in a crowded city speaks louder than words.',
    reactions: { like: 142, love: 68, fire: 39, thoughtful: 14 },
    userReaction: 'love',
    saved: false,
    comments: [
      {
        id: 'cm1',
        author: 'Liam Vance',
        isAnonymous: false,
        text: 'The contrast and shadows here are unreal 🔥',
        time: '18m ago'
      },
      {
        id: 'cm2',
        author: 'Phantom #812',
        isAnonymous: true,
        text: 'Where was this taken? Looks like Tokyo or Seoul.',
        time: '9m ago'
      }
    ]
  },
  {
    id: 'p2',
    authorName: 'Phantom #207',
    authorHandle: 'Ghost Mode',
    authorAvatar: null,
    isAnonymous: true,
    verified: false,
    community: 'OpenThoughts',
    timestamp: '1h ago',
    type: 'text',
    image: null,
    content: 'Does anyone else feel like modern social media lost its soul when everyone started curating a fake resume instead of sharing honest thoughts? That is why I love posting anonymously here—zero clout chasing, pure human connection.',
    reactions: { like: 318, love: 94, fire: 52, thoughtful: 127 },
    userReaction: 'thoughtful',
    saved: true,
    comments: [
      {
        id: 'cm3',
        author: 'Specter #091',
        isAnonymous: true,
        text: '100% agree. Removing follower anxiety changes how people talk to each other.',
        time: '45m ago'
      }
    ]
  },
  {
    id: 'p3',
    authorName: 'Liam Vance',
    authorHandle: '@liam_v',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    isAnonymous: false,
    verified: true,
    community: 'TechBuilders',
    timestamp: '3h ago',
    type: 'photo',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85',
    content: 'Just shipped our v2 Telegram Mini App integration in 48 hours! Zero app store friction, instant onboarding, and native haptic feedback feels magical.',
    reactions: { like: 210, love: 44, fire: 89, thoughtful: 19 },
    userReaction: null,
    saved: false,
    comments: []
  }
];

const PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80'
];

// --- Custom Minimalist Brand Mark for Eleutheria ---
const EleutheriaLogo = ({ isDark }) => (
  <div className="flex items-center gap-2.5 select-none">
    <div className="relative w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-fuchsia-500 flex items-center justify-center shadow-md shadow-indigo-500/25">
      <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3L4 9l8 6 8-6-8-6z" />
        <path d="M4 15l8 6 8-6" />
      </svg>
    </div>
    <div className="flex flex-col">
      <span className={`font-bold tracking-tight text-lg leading-none ${isDark ? 'text-white' : 'text-zinc-900'}`}>
        Eleutheria
      </span>
      <span className="text-[10px] font-medium tracking-widest uppercase text-indigo-400 mt-0.5">
        Free Expression
      </span>
    </div>
  </div>
);

// --- Anonymous Ghost Avatar Component ---
const GhostAvatar = ({ size = 'md' }) => {
  const dims = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-16 h-16' : 'w-10 h-10';
  const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';
  return (
    <div className={`${dims} rounded-full bg-gradient-to-br from-zinc-800 via-indigo-950 to-zinc-900 border border-indigo-500/40 flex items-center justify-center text-indigo-300 shadow-inner shrink-0`}>
      <EyeOff className={iconSize} />
    </div>
  );
};

export default function App() {
  const { tgUser, colorScheme, setColorScheme, hapticFeedback } = useTelegramWebApp();
  const isDark = colorScheme === 'dark';

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('feed'); // 'feed' | 'explore' | 'profile'
  const [feedFilter, setFeedFilter] = useState('all'); // 'all' | 'anonymous' | 'community'
  const [selectedCommunity, setSelectedCommunity] = useState(null);
  const [globalGhostMode, setGlobalGhostMode] = useState(false);

  // Content States
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [stories, setStories] = useState(INITIAL_STORIES);
  const [notifications, setNotifications] = useState([
    { id: 'n1', text: 'Phantom #812 replied to your thread in #OpenThoughts', time: '5m ago', unread: true },
    { id: 'n2', text: 'Maya Lin reacted 🔥 to your post', time: '1h ago', unread: true },
    { id: 'n3', text: 'Welcome to Eleutheria Mini App! Ghost Mode is ready.', time: '1d ago', unread: false }
  ]);

  // Modal & Drawer States
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [storySlideIndex, setStorySlideIndex] = useState(0);
  const [storyReply, setStoryReply] = useState('');
  const [activeCommentPostId, setActiveCommentPostId] = useState(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Composer Form State
  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState('');
  const [newPostCommunity, setNewPostCommunity] = useState('OpenThoughts');
  const [newPostAnonymous, setNewPostAnonymous] = useState(false);

  // Comment Input State
  const [commentText, setCommentText] = useState('');
  const [commentAnonymous, setCommentAnonymous] = useState(false);

  // Profile Sub-tab
  const [profileTab, setProfileTab] = useState('posts'); // 'posts' | 'saved' | 'settings'

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2600);
  };

  // --- Story Viewer Auto-Progress ---
  useEffect(() => {
    if (activeStoryIndex === null) return;
    const currentStory = stories[activeStoryIndex];
    if (!currentStory) return;

    const timer = setTimeout(() => {
      handleNextStorySlide();
    }, 4500);

    return () => clearTimeout(timer);
  }, [activeStoryIndex, storySlideIndex]);

  const openStory = (index) => {
    hapticFeedback('light');
    setActiveStoryIndex(index);
    setStorySlideIndex(0);
    setStories((prev) =>
      prev.map((s, idx) => (idx === index ? { ...s, viewed: true } : s))
    );
  };

  const handleNextStorySlide = () => {
    if (activeStoryIndex === null) return;
    const currentStory = stories[activeStoryIndex];
    if (storySlideIndex < currentStory.slides.length - 1) {
      setStorySlideIndex((prev) => prev + 1);
    } else if (activeStoryIndex < stories.length - 1) {
      const nextIdx = activeStoryIndex + 1;
      setActiveStoryIndex(nextIdx);
      setStorySlideIndex(0);
      setStories((prev) =>
        prev.map((s, idx) => (idx === nextIdx ? { ...s, viewed: true } : s))
      );
    } else {
      setActiveStoryIndex(null);
    }
  };

  const handlePrevStorySlide = () => {
    if (storySlideIndex > 0) {
      setStorySlideIndex((prev) => prev - 1);
    } else if (activeStoryIndex > 0) {
      const prevIdx = activeStoryIndex - 1;
      setActiveStoryIndex(prevIdx);
      setStorySlideIndex(stories[prevIdx].slides.length - 1);
    }
  };

  // --- Post Actions ---
  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostText.trim() && !newPostImage.trim()) return;

    hapticFeedback('success');
    const isAnon = newPostAnonymous || globalGhostMode;
    const randomGhostId = Math.floor(100 + Math.random() * 899);

    const created = {
      id: `p_${Date.now()}`,
      authorName: isAnon ? `Phantom #${randomGhostId}` : `${tgUser.first_name} ${tgUser.last_name || ''}`.trim(),
      authorHandle: isAnon ? 'Ghost Mode' : `@${tgUser.username}`,
      authorAvatar: isAnon ? null : tgUser.avatar,
      isAnonymous: isAnon,
      verified: !isAnon && tgUser.is_premium,
      community: newPostCommunity,
      timestamp: 'Just now',
      type: newPostImage.trim() ? 'photo' : 'text',
      image: newPostImage.trim() || null,
      content: newPostText.trim(),
      reactions: { like: 1, love: 0, fire: 0, thoughtful: 0 },
      userReaction: 'like',
      saved: false,
      comments: []
    };

    setPosts([created, ...posts]);
    setNewPostText('');
    setNewPostImage('');
    setNewPostAnonymous(false);
    setIsComposerOpen(false);
    setActiveTab('feed');
    showToast(isAnon ? 'Published in Ghost Mode 👻' : 'Published to Eleutheria ✨');
  };

  const handleReaction = (postId, reactionType) => {
    hapticFeedback('light');
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const alreadySelected = post.userReaction === reactionType;
        const updatedReactions = { ...post.reactions };

        if (post.userReaction) {
          updatedReactions[post.userReaction] = Math.max(0, updatedReactions[post.userReaction] - 1);
        }
        if (!alreadySelected) {
          updatedReactions[reactionType] = (updatedReactions[reactionType] || 0) + 1;
        }

        return {
          ...post,
          reactions: updatedReactions,
          userReaction: alreadySelected ? null : reactionType
        };
      })
    );
  };

  const handleToggleSave = (postId) => {
    hapticFeedback('light');
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const nextSaved = !p.saved;
        showToast(nextSaved ? 'Saved to collection' : 'Removed from saved');
        return { ...p, saved: nextSaved };
      })
    );
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentText.trim() || !activeCommentPostId) return;

    hapticFeedback('medium');
    const isAnon = commentAnonymous || globalGhostMode;
    const randomGhostId = Math.floor(100 + Math.random() * 899);

    const newComment = {
      id: `cm_${Date.now()}`,
      author: isAnon ? `Specter #${randomGhostId}` : `${tgUser.first_name}`,
      isAnonymous: isAnon,
      text: commentText.trim(),
      time: 'Just now'
    };

    setPosts((prev) =>
      prev.map((p) =>
        p.id === activeCommentPostId
          ? { ...p, comments: [...p.comments, newComment] }
          : p
      )
    );
    setCommentText('');
  };

  const handleSharePost = (post) => {
    hapticFeedback('light');
    const shareText = `${post.isAnonymous ? 'Anonymous' : post.authorName} on Eleutheria: "${post.content.slice(0, 80)}..."`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
    }
    showToast('Link copied for Telegram share');
  };

  // --- Filtered Posts ---
  const filteredPosts = posts.filter((post) => {
    if (selectedCommunity && post.community !== selectedCommunity) return false;
    if (feedFilter === 'anonymous' && !post.isAnonymous) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        post.content.toLowerCase().includes(q) ||
        post.community.toLowerCase().includes(q) ||
        post.authorName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const activeCommentPost = posts.find((p) => p.id === activeCommentPostId);
  const unreadNotifCount = notifications.filter((n) => n.unread).length;

  // Theme Utility Classes
  const bgMain = isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-900';
  const bgCard = isDark ? 'bg-zinc-900/90 border-zinc-800/90' : 'bg-white border-zinc-200/90';
  const bgGlass = isDark
    ? 'bg-zinc-950/85 border-zinc-800/80 backdrop-blur-xl'
    : 'bg-white/85 border-zinc-200/80 backdrop-blur-xl';
  const textMuted = isDark ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <div className={`min-h-screen w-full flex justify-center ${isDark ? 'bg-black' : 'bg-zinc-200'} font-sans antialiased selection:bg-indigo-500 selection:text-white`}>
      {/* Mobile-First Telegram Mini App Container */}
      <div className={`relative w-full max-w-md min-h-screen flex flex-col shadow-2xl overflow-x-hidden ${bgMain}`}>
        
        {/* Toast Feedback Banner */}
        {toastMessage && (
          <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-indigo-600 text-white text-xs font-medium shadow-lg shadow-indigo-600/30 flex items-center gap-2 animate-bounce">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* --- 1. TOP STICKY HEADER --- */}
        <header className={`sticky top-0 z-30 px-4 py-3 border-b ${bgGlass}`}>
          <div className="flex items-center justify-between">
            <EleutheriaLogo isDark={isDark} />

            <div className="flex items-center gap-1.5">
              {/* Quick Global Ghost Mode Toggle Pill */}
              <button
                onClick={() => {
                  hapticFeedback('medium');
                  setGlobalGhostMode(!globalGhostMode);
                  showToast(!globalGhostMode ? 'Global Ghost Mode ON 👻' : 'Identity Visible');
                }}
                title="Toggle Default Anonymous Mode"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                  globalGhostMode
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400 shadow-sm shadow-indigo-500/20'
                    : isDark
                    ? 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    : 'bg-zinc-100 border-zinc-200 text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {globalGhostMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{globalGhostMode ? 'Ghost' : 'Public'}</span>
              </button>

              {/* Search Trigger */}
              <button
                onClick={() => {
                  hapticFeedback('light');
                  setIsSearchOpen(!isSearchOpen);
                }}
                className={`p-2 rounded-full transition-colors ${
                  isDark ? 'hover:bg-zinc-800 text-zinc-300' : 'hover:bg-zinc-100 text-zinc-700'
                }`}
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Notifications Trigger */}
              <button
                onClick={() => {
                  hapticFeedback('light');
                  setIsNotificationsOpen(true);
                  setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                }}
                className={`relative p-2 rounded-full transition-colors ${
                  isDark ? 'hover:bg-zinc-800 text-zinc-300' : 'hover:bg-zinc-100 text-zinc-700'
                }`}
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-zinc-950" />
                )}
              </button>
            </div>
          </div>

          {/* Expandable Search Bar */}
          {isSearchOpen && (
            <div className="mt-3 flex items-center gap-2">
              <div className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-100 border-zinc-200'}`}>
                <Search className="w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search posts, #communities, or ghosts..."
                  className="w-full bg-transparent text-sm focus:outline-none"
                  autoFocus
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')}>
                    <X className="w-4 h-4 text-zinc-400" />
                  </button>
                )}
              </div>
            </div>
          )}
        </header>

        {/* --- MAIN SCROLLABLE CONTENT AREA --- */}
        <main className="flex-1 pb-24">
          
          {/* ==================== TAB 1: HOME FEED ==================== */}
          {activeTab === 'feed' && (
            <div>
              {/* 2. Interactive Stories Bar */}
              <section className={`py-3.5 px-3 border-b ${isDark ? 'border-zinc-900' : 'border-zinc-200/70'}`}>
                <div className="flex items-center gap-3.5 overflow-x-auto no-scrollbar pb-1">
                  {/* Add Your Story Button */}
                  <button
                    onClick={() => {
                      hapticFeedback('light');
                      setNewPostAnonymous(globalGhostMode);
                      setIsComposerOpen(true);
                    }}
                    className="flex flex-col items-center gap-1.5 shrink-0 group"
                  >
                    <div className="relative w-16 h-16 rounded-full p-0.5 border-2 border-dashed border-indigo-500/60 flex items-center justify-center group-active:scale-95 transition-transform">
                      <img
                        src={tgUser.avatar}
                        alt="You"
                        className="w-full h-full rounded-full object-cover opacity-80"
                      />
                      <div className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center ring-2 ring-zinc-950">
                        <span className="text-sm font-bold leading-none">+</span>
                      </div>
                    </div>
                    <span className={`text-[11px] font-medium ${textMuted}`}>Your Story</span>
                  </button>

                  {/* User & Ghost Stories */}
                  {stories.map((story, idx) => (
                    <button
                      key={story.id}
                      onClick={() => openStory(idx)}
                      className="flex flex-col items-center gap-1.5 shrink-0 group"
                    >
                      <div
                        className={`w-16 h-16 rounded-full p-[2.5px] transition-transform group-active:scale-95 ${
                          story.viewed
                            ? isDark
                              ? 'bg-zinc-800'
                              : 'bg-zinc-300'
                            : story.isAnonymous
                            ? 'bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400'
                            : 'bg-gradient-to-tr from-amber-500 via-rose-500 to-violet-600'
                        }`}
                      >
                        <div className={`w-full h-full rounded-full p-0.5 ${isDark ? 'bg-zinc-950' : 'bg-white'}`}>
                          {story.isAnonymous ? (
                            <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center text-indigo-400">
                              <EyeOff className="w-6 h-6" />
                            </div>
                          ) : (
                            <img
                              src={story.avatar}
                              alt={story.user}
                              className="w-full h-full rounded-full object-cover"
                            />
                          )}
                        </div>
                      </div>
                      <span className="text-[11px] font-medium max-w-[68px] truncate">
                        {story.isAnonymous ? story.user : story.user.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Feed Filter Pills (All / Ghost Mode Only / Active Community) */}
              <div className="px-4 pt-3 pb-1 flex items-center gap-2 overflow-x-auto no-scrollbar">
                <button
                  onClick={() => {
                    hapticFeedback('light');
                    setFeedFilter('all');
                    setSelectedCommunity(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 ${
                    feedFilter === 'all' && !selectedCommunity
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                      : isDark
                      ? 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                      : 'bg-zinc-200/70 text-zinc-600'
                  }`}
                >
                  For You
                </button>
                <button
                  onClick={() => {
                    hapticFeedback('light');
                    setFeedFilter('anonymous');
                    setSelectedCommunity(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 ${
                    feedFilter === 'anonymous'
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                      : isDark
                      ? 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                      : 'bg-zinc-200/70 text-zinc-600'
                  }`}
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Ghost Feed</span>
                </button>
                {selectedCommunity && (
                  <button
                    onClick={() => setSelectedCommunity(null)}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-violet-600/20 text-violet-400 border border-violet-500/40 flex items-center gap-1 shrink-0"
                  >
                    <span>#{selectedCommunity}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* 4. Dual-Style Feed Cards */}
              <div className="px-3 py-3 space-y-4">
                {filteredPosts.length === 0 ? (
                  <div className={`p-8 rounded-2xl border text-center ${bgCard}`}>
                    <EyeOff className="w-10 h-10 mx-auto text-indigo-400 mb-2 opacity-80" />
                    <p className="font-semibold text-sm">No posts match this filter</p>
                    <p className={`text-xs mt-1 ${textMuted}`}>Try switching feeds or start a new discussion.</p>
                  </div>
                ) : (
                  filteredPosts.map((post) => {
                    const totalReactions = Object.values(post.reactions).reduce((a, b) => a + b, 0);
                    return (
                      <article
                        key={post.id}
                        className={`rounded-2xl border overflow-hidden transition-all shadow-sm ${bgCard}`}
                      >
                        {/* Card Header */}
                        <div className="p-3.5 flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            {post.isAnonymous ? (
                              <GhostAvatar />
                            ) : (
                              <img
                                src={post.authorAvatar}
                                alt={post.authorName}
                                className="w-10 h-10 rounded-full object-cover ring-1 ring-zinc-700/40"
                              />
                            )}
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-semibold text-sm leading-tight">
                                  {post.authorName}
                                </span>
                                {post.verified && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 fill-sky-400/10" />
                                )}
                                {post.isAnonymous && (
                                  <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
                                    Anonymous
                                  </span>
                                )}
                              </div>
                              <div className={`flex items-center gap-1.5 text-xs mt-0.5 ${textMuted}`}>
                                <span>{post.timestamp}</span>
                                <span>•</span>
                                <button
                                  onClick={() => {
                                    hapticFeedback('light');
                                    setSelectedCommunity(post.community);
                                  }}
                                  className="text-indigo-400 hover:underline font-medium"
                                >
                                  #{post.community}
                                </button>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => handleToggleSave(post.id)}
                            className={`p-2 rounded-full transition-colors ${
                              post.saved
                                ? 'text-amber-400'
                                : isDark
                                ? 'text-zinc-500 hover:text-zinc-300'
                                : 'text-zinc-400 hover:text-zinc-700'
                            }`}
                            aria-label="Save post"
                          >
                            <Bookmark className={`w-4 h-4 ${post.saved ? 'fill-amber-400' : ''}`} />
                          </button>
                        </div>

                        {/* Facebook-Style Rich Typography Post Body (when text-only or caption above/below) */}
                        {post.type === 'text' ? (
                          <div className="px-4 pb-4 pt-1">
                            <div className={`p-4 rounded-xl border ${isDark ? 'bg-zinc-950/60 border-zinc-800/80' : 'bg-zinc-50 border-zinc-200/80'}`}>
                              <p className="text-[15px] leading-relaxed whitespace-pre-line font-normal">
                                {post.content}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <>
                            {post.content && (
                              <p className="px-3.5 pb-3 text-sm leading-relaxed">
                                {post.content}
                              </p>
                            )}
                            {/* Instagram-Style High-Contrast Media */}
                            <div className="relative w-full bg-zinc-900 overflow-hidden">
                              <img
                                src={post.image}
                                alt="Post visual"
                                onDoubleClick={() => handleReaction(post.id, 'love')}
                                className="w-full max-h-[420px] object-cover select-none cursor-pointer"
                              />
                            </div>
                          </>
                        )}

                        {/* Multi-Reaction Bar (Like, Love, Fire, Thoughtful) */}
                        <div className={`px-3.5 py-2.5 border-t flex items-center justify-between ${isDark ? 'border-zinc-800/80' : 'border-zinc-100'}`}>
                          <div className="flex items-center gap-1">
                            {[
                              { key: 'like', emoji: '👍', label: 'Like' },
                              { key: 'love', emoji: '❤️', label: 'Love' },
                              { key: 'fire', emoji: '🔥', label: 'Fire' },
                              { key: 'thoughtful', emoji: '💡', label: 'Insight' }
                            ].map((r) => {
                              const active = post.userReaction === r.key;
                              return (
                                <button
                                  key={r.key}
                                  onClick={() => handleReaction(post.id, r.key)}
                                  className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 transition-all active:scale-90 ${
                                    active
                                      ? 'bg-indigo-600/20 border border-indigo-500/50 text-indigo-300 font-semibold'
                                      : isDark
                                      ? 'hover:bg-zinc-800 text-zinc-400'
                                      : 'hover:bg-zinc-100 text-zinc-600'
                                  }`}
                                >
                                  <span>{r.emoji}</span>
                                  {post.reactions[r.key] > 0 && (
                                    <span className="text-[11px]">{post.reactions[r.key]}</span>
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex items-center gap-2">
                            {/* Open Comment Drawer */}
                            <button
                              onClick={() => {
                                hapticFeedback('light');
                                setActiveCommentPostId(post.id);
                                setCommentAnonymous(globalGhostMode);
                              }}
                              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                                isDark ? 'hover:bg-zinc-800 text-zinc-300' : 'hover:bg-zinc-100 text-zinc-700'
                              }`}
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span>{post.comments.length}</span>
                            </button>

                            {/* Share */}
                            <button
                              onClick={() => handleSharePost(post)}
                              className={`p-1.5 rounded-full transition-colors ${
                                isDark ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-100 text-zinc-600'
                              }`}
                              aria-label="Share"
                            >
                              <Share2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* ==================== TAB 2: EXPLORE & COMMUNITIES ==================== */}
          {activeTab === 'explore' && (
            <div className="p-4 space-y-5">
              <div>
                <h2 className="text-lg font-bold tracking-tight">Communities & Circles</h2>
                <p className={`text-xs mt-0.5 ${textMuted}`}>
                  Join topic hubs or post anonymously without judgment.
                </p>
              </div>

              {/* Community Cards */}
              <div className="grid grid-cols-1 gap-3">
                {COMMUNITIES.map((comm) => (
                  <div
                    key={comm.id}
                    onClick={() => {
                      hapticFeedback('light');
                      setSelectedCommunity(comm.tag);
                      setActiveTab('feed');
                    }}
                    className={`p-4 rounded-2xl border cursor-pointer transition-transform active:scale-[0.99] flex items-center justify-between ${bgCard}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${comm.color} flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                        <Hash className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-sm">{comm.name}</h3>
                          <span className={`text-[11px] px-2 py-0.5 rounded-full ${isDark ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600'}`}>
                            {comm.members}
                          </span>
                        </div>
                        <p className={`text-xs mt-1 line-clamp-1 ${textMuted}`}>{comm.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 shrink-0 ${textMuted}`} />
                  </div>
                ))}
              </div>

              {/* Visual Grid Discovery (Instagram Explore Vibe) */}
              <div>
                <h3 className="text-sm font-bold mb-3 flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span>Trending Visuals</span>
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {posts
                    .filter((p) => p.image)
                    .map((p) => (
                      <div
                        key={p.id}
                        onClick={() => {
                          hapticFeedback('light');
                          setActiveTab('feed');
                        }}
                        className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer bg-zinc-900"
                      >
                        <img
                          src={p.image}
                          alt={p.community}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-2.5">
                          <span className="text-[10px] font-semibold text-indigo-300">#{p.community}</span>
                          <p className="text-xs text-white font-medium line-clamp-1">{p.content}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== TAB 3: PROFILE & TELEGRAM SETTINGS ==================== */}
          {activeTab === 'profile' && (
            <div className="p-4 space-y-5">
              {/* User Telegram Identity Card */}
              <div className={`p-5 rounded-3xl border relative overflow-hidden ${bgCard}`}>
                <div className="flex items-center gap-4">
                  <img
                    src={tgUser.avatar}
                    alt={tgUser.first_name}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-indigo-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <h2 className="font-bold text-lg leading-tight">
                        {tgUser.first_name} {tgUser.last_name}
                      </h2>
                      {tgUser.is_premium && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-sky-500/20 text-sky-400">
                          TG PRO
                        </span>
                      )}
                    </div>
                    <p className={`text-xs ${textMuted}`}>@{tgUser.username} • ID: {tgUser.id}</p>
                    <div className="flex items-center gap-4 mt-2.5 text-xs">
                      <div>
                        <span className="font-bold">{posts.length}</span>{' '}
                        <span className={textMuted}>Posts</span>
                      </div>
                      <div>
                        <span className="font-bold">1.4K</span>{' '}
                        <span className={textMuted}>Followers</span>
                      </div>
                      <div>
                        <span className="font-bold">{posts.filter((p) => p.saved).length}</span>{' '}
                        <span className={textMuted}>Saved</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Sub-Navigation */}
              <div className={`grid grid-cols-3 p-1 rounded-xl border ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-100 border-zinc-200'}`}>
                {[
                  { id: 'posts', label: 'My Feed' },
                  { id: 'saved', label: 'Saved' },
                  { id: 'settings', label: 'TG Settings' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      hapticFeedback('light');
                      setProfileTab(t.id);
                    }}
                    className={`py-2 rounded-lg text-xs font-semibold transition-all ${
                      profileTab === t.id
                        ? 'bg-indigo-600 text-white shadow'
                        : textMuted
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Profile Tab Contents */}
              {profileTab === 'posts' && (
                <div className="space-y-3">
                  {posts.map((p) => (
                    <div key={p.id} className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${bgCard}`}>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-indigo-400">#{p.community}</span>
                          {p.isAnonymous && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300">
                              Ghost Post
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-medium truncate mt-1">{p.content}</p>
                        <span className={`text-[11px] ${textMuted}`}>{p.timestamp}</span>
                      </div>
                      {p.image && (
                        <img src={p.image} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              )}

              {profileTab === 'saved' && (
                <div className="space-y-3">
                  {posts.filter((p) => p.saved).length === 0 ? (
                    <div className={`p-8 rounded-2xl border text-center ${bgCard}`}>
                      <Bookmark className="w-8 h-8 mx-auto text-zinc-500 mb-2" />
                      <p className="text-sm font-medium">No saved posts yet</p>
                    </div>
                  ) : (
                    posts
                      .filter((p) => p.saved)
                      .map((p) => (
                        <div key={p.id} className={`p-4 rounded-2xl border ${bgCard}`}>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-semibold text-indigo-400">{p.authorName}</span>
                            <button onClick={() => handleToggleSave(p.id)} className="text-amber-400">
                              <Bookmark className="w-4 h-4 fill-amber-400" />
                            </button>
                          </div>
                          <p className="text-sm">{p.content}</p>
                        </div>
                      ))
                  )}
                </div>
              )}

              {profileTab === 'settings' && (
                <div className={`p-4 rounded-2xl border space-y-4 ${bgCard}`}>
                  {/* Telegram Theme Switcher */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-indigo-500/15 text-indigo-400">
                        {isDark ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">Telegram Appearance</p>
                        <p className={`text-xs ${textMuted}`}>
                          {isDark ? 'Dark Mode Active' : 'Light Mode Active'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        hapticFeedback('medium');
                        setColorScheme(isDark ? 'light' : 'dark');
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        isDark
                          ? 'bg-zinc-800 border-zinc-700 text-white'
                          : 'bg-zinc-100 border-zinc-300 text-zinc-900'
                      }`}
                    >
                      Switch to {isDark ? 'Light' : 'Dark'}
                    </button>
                  </div>

                  {/* Default Ghost Mode Setting */}
                  <div className="flex items-center justify-between pt-3 border-t border-zinc-800/50">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-violet-500/15 text-violet-400">
                        <Shield className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">Default Ghost Mode</p>
                        <p className={`text-xs ${textMuted}`}>
                          Mask your Telegram identity on new posts
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        hapticFeedback('medium');
                        setGlobalGhostMode(!globalGhostMode);
                      }}
                      className={`w-12 h-6 rounded-full transition-colors p-0.5 ${
                        globalGhostMode ? 'bg-indigo-600' : 'bg-zinc-700'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full bg-white transition-transform ${
                          globalGhostMode ? 'translate-x-6' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        {/* --- BOTTOM NAVIGATION BAR (Telegram Mini App Dock) --- */}
        <nav className={`fixed bottom-0 w-full max-w-md z-30 border-t px-6 py-2.5 flex items-center justify-between ${bgGlass}`}>
          <button
            onClick={() => {
              hapticFeedback('light');
              setActiveTab('feed');
            }}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'feed' ? 'text-indigo-500' : textMuted
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-semibold">Feed</span>
          </button>

          <button
            onClick={() => {
              hapticFeedback('light');
              setActiveTab('explore');
            }}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'explore' ? 'text-indigo-500' : textMuted
            }`}
          >
            <Compass className="w-5 h-5" />
            <span className="text-[10px] font-semibold">Explore</span>
          </button>

          {/* Center Create Post CTA */}
          <button
            onClick={() => {
              hapticFeedback('medium');
              setNewPostAnonymous(globalGhostMode);
              setIsComposerOpen(true);
            }}
            className="flex items-center justify-center w-12 h-12 -mt-5 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/40 active:scale-95 transition-transform"
            aria-label="Create Post"
          >
            <PlusSquare className="w-6 h-6" />
          </button>

          <button
            onClick={() => {
              hapticFeedback('light');
              setIsNotificationsOpen(true);
            }}
            className={`relative flex flex-col items-center gap-1 transition-colors ${textMuted}`}
          >
            <Bell className="w-5 h-5" />
            <span className="text-[10px] font-semibold">Alerts</span>
            {unreadNotifCount > 0 && (
              <span className="absolute top-0 right-1 w-2 h-2 rounded-full bg-rose-500" />
            )}
          </button>

          <button
            onClick={() => {
              hapticFeedback('light');
              setActiveTab('profile');
            }}
            className={`flex flex-col items-center gap-1 transition-colors ${
              activeTab === 'profile' ? 'text-indigo-500' : textMuted
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-semibold">Profile</span>
          </button>
        </nav>

        {/* --- MODAL 1: FULL-SCREEN STORY VIEWER --- */}
        {activeStoryIndex !== null && stories[activeStoryIndex] && (
          <div className="fixed inset-0 z-50 bg-black flex flex-col justify-between max-w-md mx-auto">
            {/* Progress Bars */}
            <div className="pt-3 px-3 flex gap-1.5 z-20">
              {stories[activeStoryIndex].slides.map((_, idx) => (
                <div key={idx} className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden">
                  <div
                    className={`h-full bg-white transition-all duration-300 ${
                      idx < storySlideIndex
                        ? 'w-full'
                        : idx === storySlideIndex
                        ? 'w-full animate-pulse'
                        : 'w-0'
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Story Header */}
            <div className="px-4 py-3 flex items-center justify-between z-20">
              <div className="flex items-center gap-2.5">
                {stories[activeStoryIndex].isAnonymous ? (
                  <GhostAvatar size="sm" />
                ) : (
                  <img
                    src={stories[activeStoryIndex].avatar}
                    alt=""
                    className="w-8 h-8 rounded-full object-cover border border-white/40"
                  />
                )}
                <div>
                  <p className="text-white text-xs font-bold">
                    {stories[activeStoryIndex].user}
                  </p>
                  <p className="text-white/60 text-[10px]">
                    {stories[activeStoryIndex].slides[storySlideIndex]?.time}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveStoryIndex(null)}
                className="p-2 rounded-full bg-black/40 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Story Image & Tap Zones */}
            <div className="relative flex-1 flex items-center justify-center overflow-hidden">
              <img
                src={stories[activeStoryIndex].slides[storySlideIndex]?.image}
                alt="Story"
                className="w-full h-full object-cover"
              />
              {/* Left / Right Tap Areas */}
              <div
                onClick={handlePrevStorySlide}
                className="absolute inset-y-0 left-0 w-1/3 z-10 cursor-pointer"
              />
              <div
                onClick={handleNextStorySlide}
                className="absolute inset-y-0 right-0 w-2/3 z-10 cursor-pointer"
              />
              {/* Caption Overlay */}
              <div className="absolute bottom-4 inset-x-4 p-3.5 rounded-2xl bg-black/60 backdrop-blur-md text-white text-sm">
                {stories[activeStoryIndex].slides[storySlideIndex]?.caption}
              </div>
            </div>

            {/* Story Reply Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!storyReply.trim()) return;
                hapticFeedback('success');
                setStoryReply('');
                showToast('Reply sent via Telegram DM');
                setActiveStoryIndex(null);
              }}
              className="p-3 bg-black flex items-center gap-2 z-20"
            >
              <input
                type="text"
                value={storyReply}
                onChange={(e) => setStoryReply(e.target.value)}
                placeholder="Send a quick reply..."
                className="flex-1 px-4 py-2.5 rounded-full bg-zinc-900 border border-zinc-700 text-white text-xs focus:outline-none"
              />
              <button
                type="submit"
                className="p-2.5 rounded-full bg-indigo-600 text-white"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* --- MODAL 2: CREATE POST COMPOSER --- */}
        {isComposerOpen && (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className={`w-full max-w-md rounded-t-3xl sm:rounded-3xl border p-5 space-y-4 ${bgCard}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base">Create Post</h3>
                <button
                  onClick={() => setIsComposerOpen(false)}
                  className="p-1.5 rounded-full hover:bg-zinc-800/60"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Explicit "Post Anonymously" Switch Card */}
              <div
                onClick={() => {
                  hapticFeedback('medium');
                  setNewPostAnonymous(!newPostAnonymous);
                }}
                className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                  newPostAnonymous
                    ? 'bg-indigo-600/15 border-indigo-500 text-indigo-300'
                    : isDark
                    ? 'bg-zinc-950 border-zinc-800'
                    : 'bg-zinc-50 border-zinc-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <GhostAvatar size="sm" />
                  <div>
                    <p className="text-xs font-bold">
                      {newPostAnonymous ? 'Ghost Mode Enabled' : 'Post Anonymously'}
                    </p>
                    <p className={`text-[11px] ${textMuted}`}>
                      {newPostAnonymous
                        ? 'Your Telegram name & avatar are completely hidden'
                        : `Posting publicly as ${tgUser.first_name}`}
                    </p>
                  </div>
                </div>
                <div
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                    newPostAnonymous ? 'bg-indigo-600' : 'bg-zinc-700'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      newPostAnonymous ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </div>
              </div>

              <form onSubmit={handleCreatePost} className="space-y-3.5">
                {/* Community Selector */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {COMMUNITIES.map((c) => (
                    <button
                      type="button"
                      key={c.id}
                      onClick={() => setNewPostCommunity(c.tag)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 border transition-all ${
                        newPostCommunity === c.tag
                          ? 'bg-indigo-600 border-indigo-500 text-white'
                          : isDark
                          ? 'bg-zinc-950 border-zinc-800 text-zinc-400'
                          : 'bg-zinc-100 border-zinc-200 text-zinc-600'
                      }`}
                    >
                      #{c.tag}
                    </button>
                  ))}
                </div>

                {/* Text Caption / Thought */}
                <textarea
                  rows={4}
                  value={newPostText}
                  onChange={(e) => setNewPostText(e.target.value)}
                  placeholder={
                    newPostAnonymous
                      ? 'Share an honest thought without revealing who you are...'
                      : "What's on your mind?"
                  }
                  className={`w-full p-3.5 rounded-2xl border text-sm resize-none focus:outline-none focus:border-indigo-500 ${
                    isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
                  }`}
                />

                {/* Optional Photo URL Input + Presets */}
                <div className="space-y-2">
                  <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-50 border-zinc-200'}`}>
                    <ImageIcon className="w-4 h-4 text-indigo-400 shrink-0" />
                    <input
                      type="url"
                      value={newPostImage}
                      onChange={(e) => setNewPostImage(e.target.value)}
                      placeholder="Paste image URL (optional)..."
                      className="w-full bg-transparent text-xs focus:outline-none"
                    />
                    {newPostImage && (
                      <button type="button" onClick={() => setNewPostImage('')}>
                        <X className="w-4 h-4 text-zinc-400" />
                      </button>
                    )}
                  </div>

                  {/* Quick Visual Presets */}
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] ${textMuted}`}>Presets:</span>
                    {PRESET_IMAGES.map((url, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setNewPostImage(url)}
                        className={`w-10 h-10 rounded-lg overflow-hidden border-2 transition-all ${
                          newPostImage === url ? 'border-indigo-500 scale-105' : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={url} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!newPostText.trim() && !newPostImage.trim()}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 disabled:opacity-40 active:scale-[0.99] transition-all"
                >
                  {newPostAnonymous ? 'Publish Anonymously 👻' : 'Share Post ✨'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL 3: COMMENT DRAWER WITH ANONYMOUS TOGGLE --- */}
        {activeCommentPost && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-end justify-center">
            <div className={`w-full max-w-md rounded-t-3xl border-t max-h-[82vh] flex flex-col ${bgCard}`}>
              <div className="p-4 border-b border-zinc-800/60 flex items-center justify-between">
                <h3 className="font-bold text-sm">
                  Discussion ({activeCommentPost.comments.length})
                </h3>
                <button
                  onClick={() => setActiveCommentPostId(null)}
                  className="p-1.5 rounded-full hover:bg-zinc-800/60"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Comments List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
                {activeCommentPost.comments.length === 0 ? (
                  <p className={`text-center text-xs py-8 ${textMuted}`}>
                    No replies yet. Start the conversation!
                  </p>
                ) : (
                  activeCommentPost.comments.map((c) => (
                    <div key={c.id} className="flex items-start gap-2.5">
                      {c.isAnonymous ? (
                        <GhostAvatar size="sm" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0">
                          {c.author[0]}
                        </div>
                      )}
                      <div className={`flex-1 p-3 rounded-2xl text-xs ${isDark ? 'bg-zinc-950' : 'bg-zinc-100'}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold flex items-center gap-1.5">
                            {c.author}
                            {c.isAnonymous && (
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-400">
                                Ghost
                              </span>
                            )}
                          </span>
                          <span className={`text-[10px] ${textMuted}`}>{c.time}</span>
                        </div>
                        <p className="leading-relaxed">{c.text}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Comment Input with Anonymous Switch */}
              <form onSubmit={handleAddComment} className="p-3 border-t border-zinc-800/60 space-y-2">
                <div className="flex items-center justify-between px-1">
                  <button
                    type="button"
                    onClick={() => {
                      hapticFeedback('light');
                      setCommentAnonymous(!commentAnonymous);
                    }}
                    className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full transition-colors ${
                      commentAnonymous
                        ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/40'
                        : textMuted
                    }`}
                  >
                    <EyeOff className="w-3 h-3" />
                    <span>{commentAnonymous ? 'Commenting as Ghost' : 'Comment Anonymously: OFF'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder={
                      commentAnonymous ? 'Write an anonymous reply...' : 'Add a comment...'
                    }
                    className={`flex-1 px-4 py-2.5 rounded-full border text-xs focus:outline-none focus:border-indigo-500 ${
                      isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-100 border-zinc-200'
                    }`}
                  />
                  <button
                    type="submit"
                    disabled={!commentText.trim()}
                    className="p-2.5 rounded-full bg-indigo-600 text-white disabled:opacity-40"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL 4: NOTIFICATIONS DRAWER --- */}
        {isNotificationsOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-end sm:items-center justify-center">
            <div className={`w-full max-w-md rounded-t-3xl sm:rounded-3xl border p-5 space-y-4 ${bgCard}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-base">Activity & Alerts</h3>
                <button
                  onClick={() => setIsNotificationsOpen(false)}
                  className="p-1.5 rounded-full hover:bg-zinc-800/60"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-2.5">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 rounded-2xl border text-xs flex items-center justify-between gap-3 ${
                      isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <p className="leading-relaxed">{n.text}</p>
                    <span className={`text-[10px] shrink-0 ${textMuted}`}>{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}