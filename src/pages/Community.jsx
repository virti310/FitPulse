import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Send, PlusCircle, Crown, Trophy, Medal } from 'lucide-react';

// Initial Mock Data
const INITIAL_FEED = [
  {
    id: 1,
    user: 'Sarah Jenkins',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    time: '2 hours ago',
    type: 'Workout',
    title: 'Morning Flow',
    description: 'Feeling super centered today. Hit my 14 day streak!',
    likes: 12,
    hasLiked: false,
    comments: [
      { id: 101, user: 'David', text: 'Great job Sarah!' }
    ]
  },
  {
    id: 2,
    user: 'David Chen',
    avatar: 'https://i.pravatar.cc/150?u=david',
    time: '5 hours ago',
    type: 'Run',
    title: '5K Evening Run',
    description: 'Pushed the pace today. New PR!',
    likes: 34,
    hasLiked: true,
    comments: []
  }
];

const MOCK_LEADERBOARD = [
  { id: 1, name: 'David Goggins', steps: '94,200', rank: 1, color: '#fbbf24', icon: Crown },
  { id: 2, name: 'Sarah Connor', steps: '88,150', rank: 2, color: '#94a3b8', icon: Trophy },
  { id: 3, name: 'Alex Honnold', steps: '82,400', rank: 3, color: '#b45309', icon: Medal }
];

const FeedItem = ({ post }) => {
  const [liked, setLiked] = useState(post.hasLiked);
  const [likes, setLikes] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments);
  const [newComment, setNewComment] = useState('');

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { id: Date.now(), user: 'You', text: newComment }]);
    setNewComment('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bento-item large"
      style={{ marginBottom: '1.5rem', padding: '1.5rem' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <img src={post.avatar} alt={post.user} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />
        <div>
          <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{post.user}</h4>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{post.time} • {post.type}</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ margin: '0 0 0.5rem 0' }}>{post.title}</h3>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>{post.description}</p>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={handleLike}
          style={{ background: 'none', border: 'none', color: liked ? '#ef4444' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}
        >
          <Heart fill={liked ? '#ef4444' : 'none'} size={20} />
          {likes}
        </motion.button>
        <button 
          onClick={() => setShowComments(!showComments)}
          style={{ background: 'none', border: 'none', color: showComments ? '#3b82f6' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}
        >
          <MessageCircle size={20} /> {comments.length} Comments
        </button>
      </div>

      {/* Comments Section */}
      <AnimatePresence>
        {showComments && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', marginTop: '1rem' }}
          >
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
              {comments.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                  {comments.map(c => (
                    <div key={c.id} style={{ fontSize: '0.85rem' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>{c.user}: </strong>
                      <span style={{ color: 'var(--text-secondary)' }}>{c.text}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 1rem 0' }}>No comments yet. Be the first!</p>
              )}
              
              <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '0.5rem' }}>
                <input 
                  type="text" 
                  placeholder="Write a comment..." 
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  style={{ flex: 1, padding: '8px 12px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: '#fff', outline: 'none', fontSize: '0.85rem' }}
                />
                <button type="submit" style={{ background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Community = () => {
  const [feed, setFeed] = useState(INITIAL_FEED);
  const [newPostText, setNewPostText] = useState('');

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newPost = {
      id: Date.now(),
      user: 'You',
      avatar: 'https://ui-avatars.com/api/?name=You&background=10b981&color=fff',
      time: 'Just now',
      type: 'Update',
      title: 'Status Update',
      description: newPostText,
      likes: 0,
      hasLiked: false,
      comments: []
    };

    setFeed([newPost, ...feed]);
    setNewPostText('');
  };

  return (
    <motion.div
      className="content-area"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ paddingBottom: '100px' }}
    >
      <header style={{ marginBottom: '2rem', marginTop: '1rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Community
        </h2>
        <p style={{ color: 'var(--text-secondary)' }}>Share your progress with friends.</p>
      </header>

      {/* LEADERBOARD WIDGET */}
      <div className="card" style={{ marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.1), rgba(0,0,0,0.4))', border: '1px solid rgba(251, 191, 36, 0.2)' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#fbbf24' }}>
          <Crown size={20} /> Weekly Step Leaders
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {MOCK_LEADERBOARD.map((user) => {
            const Icon = user.icon;
            return (
              <div key={user.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', padding: '0.75rem 1rem', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: user.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={16} color="#fff" />
                  </div>
                  <span style={{ fontWeight: 'bold' }}>{user.name}</span>
                </div>
                <div style={{ fontWeight: 'bold', color: 'var(--accent-primary)' }}>{user.steps}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Create Post Form */}
      <div className="bento-item large" style={{ marginBottom: '2rem', padding: '1rem' }}>
        <form onSubmit={handleCreatePost} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <textarea 
            placeholder="Share an update or achievement..."
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            rows={2}
            style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: '#fff', outline: 'none', resize: 'none', fontFamily: 'inherit' }}
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn" style={{ background: '#10b981', color: '#fff', border: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '8px 16px' }}>
              <PlusCircle size={18} /> Post Update
            </button>
          </div>
        </form>
      </div>

      {/* Feed List */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <AnimatePresence>
          {feed.map((post) => (
            <FeedItem key={post.id} post={post} />
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Community;
