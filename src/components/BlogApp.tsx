import React, { useState, useEffect } from 'react';
import { Plus, RotateCw, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Post } from '../types';
import PostCard from './PostCard';

export default function BlogApp() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // New Post Form State
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostBody, setNewPostBody] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
      const data = await response.json();
      // Enrich with views and likes (simulated)
      const enrichedPosts = data.map((p: any) => ({
        ...p,
        views: Math.floor(Math.random() * 100),
        likes: Math.floor(Math.random() * 20),
      }));
      setPosts(enrichedPosts);
    } catch (error) {
      console.error('Xatolik yuz berdi:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLike = (postId: number, delta: number) => {
    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          const newLikes = Math.max(0, post.likes + delta);
          return { ...post, likes: newLikes };
        }
        return post;
      })
    );
  };

  const handleView = (postId: number) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId ? { ...post, views: post.views + 1 } : post
      )
    );
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostBody.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: newPostTitle,
          body: newPostBody,
          userId: 1,
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      });

      const data = await response.json();
      
      // JSONPlaceholder API returns the same object with ID 101 for mock success.
      // We'll treat it as a new post for our local state.
      const newPost: Post = {
        ...data,
        id: Date.now(), // Unique ID for our local state
        views: 0,
        likes: 0,
      };

      setPosts([newPost, ...posts]);
      setNewPostTitle('');
      setNewPostBody('');
      setShowAddForm(false);
    } catch (error) {
      console.error('Post yaratishda xatolik:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-slate-100 pb-20">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 text-blue-400 mb-2">
              <LayoutGrid size={24} />
              <span className="font-bold tracking-widest text-xs uppercase">Premium Blog Dashboard</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
              Koinot <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 text-3xl md:text-5xl">Yangiliklari</span>
            </h1>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddForm(!showAddForm)}
            id="toggle-add-form-btn"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-blue-600/20 transition-all self-start md:self-center"
          >
            {showAddForm ? 'Bekor qilish' : (
              <><Plus size={20} /> Yangi Post</>
            )}
          </motion.button>
        </header>

        {/* Add New Post Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card p-8 rounded-3xl mb-12 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
              <h2 className="text-2xl font-bold mb-6 text-white">Yangi maqola yaratish</h2>
              <form onSubmit={handleCreatePost} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-400 mb-2">Maqola sarlavhasi</label>
                  <input
                    type="text"
                    id="new-post-title"
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    placeholder="Sarlavhani kiriting..."
                    className="w-full px-5 py-4 rounded-xl dark-input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-400 mb-2">Maqola mazmuni</label>
                  <textarea
                    id="new-post-body"
                    value={newPostBody}
                    onChange={(e) => setNewPostBody(e.target.value)}
                    placeholder="Matnni bu yerga yozing..."
                    rows={4}
                    className="w-full px-5 py-4 rounded-xl dark-input resize-none"
                    required
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  disabled={isSubmitting}
                  type="submit"
                  id="submit-post-btn"
                  className="w-full bg-blue-600 text-white font-bold py-5 rounded-2xl shadow-xl hover:bg-blue-500 transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-lg"
                >
                  {isSubmitting ? (
                    <><RotateCw className="animate-spin" size={22} /> Jarayonda...</>
                  ) : 'Maqolani chop etish'}
                </motion.button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Posts Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
            </div>
            <p className="text-slate-400 font-medium tracking-wide">Ma'lumotlar yuklanmoqda...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10">
            <AnimatePresence mode="popLayout">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLike}
                  onView={handleView}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {posts.length === 0 && !isLoading && (
          <div className="text-center py-32 glass-card rounded-3xl">
            <p className="text-slate-400 text-lg font-medium">Hozircha hech qanday post yo'q.</p>
          </div>
        )}
      </div>
    </div>
  );
}
