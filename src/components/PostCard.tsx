import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Eye, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Post, Comment } from '../types';
import CommentForm from './CommentForm';

interface PostCardProps {
  post: Post;
  onLike: (postId: number, delta: number) => void;
  onView: (postId: number) => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, onLike, onView }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [localComments, setLocalComments] = useState<Comment[]>([]);

  const handleToggleExpand = () => {
    if (!isExpanded) {
      onView(post.id);
    }
    setIsExpanded(!isExpanded);
  };

  const handleAddComment = (text: string) => {
    const newComment: Comment = {
      id: Date.now(),
      postId: post.id,
      name: 'Siz',
      email: 'user@example.com',
      body: text,
    };
    setLocalComments([newComment, ...localComments]);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="glass-card rounded-3xl overflow-hidden hover:border-blue-500/50 shadow-lg hover:shadow-blue-500/5 transition-all group"
    >
      <div className="p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
            <span className="font-bold text-lg">{(post.title[0] || '').toUpperCase()}</span>
          </div>
          <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">Maqola #{post.id}</span>
        </div>

        <h2 className="text-2xl font-bold text-white mb-4 capitalize group-hover:text-blue-400 transition-colors">
          {post.title}
        </h2>
        
        <p className={`text-slate-400 leading-relaxed text-lg font-medium ${!isExpanded ? 'line-clamp-2' : ''}`}>
          {post.body}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onLike(post.id, 1)}
              id={`like-btn-${post.id}`}
              className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors"
            >
              <ThumbsUp size={20} />
              <span className="text-sm font-bold">{post.likes}</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onLike(post.id, -1)}
              id={`dislike-btn-${post.id}`}
              className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors"
            >
              <ThumbsDown size={20} />
            </motion.button>
            <div className="flex items-center gap-2 text-slate-500">
              <Eye size={20} />
              <span className="text-sm font-bold">{post.views}</span>
            </div>
          </div>

          <motion.button
            whileHover={{ x: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleToggleExpand}
            id={`expand-btn-${post.id}`}
            className="flex items-center gap-2 text-blue-400 font-bold text-sm bg-blue-500/10 px-6 py-2.5 rounded-xl hover:bg-blue-500/20 transition-all border border-blue-500/20"
          >
            {isExpanded ? (
              <>Qisqartirish <ChevronUp size={18} /></>
            ) : (
              <>Batafsil o'qish <ChevronDown size={18} /></>
            )}
          </motion.button>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: "anticipate" }}
              className="overflow-hidden"
            >
              <div className="mt-8 pt-8 border-t border-brand-border">
                <div className="flex items-center gap-3 mb-6 text-white font-bold text-xl uppercase tracking-tight">
                  <MessageCircle size={22} className="text-blue-400 shadow-sm" />
                  <h3>Fikrlar</h3>
                </div>
                
                <CommentForm onAddComment={handleAddComment} />

                <div className="mt-8 space-y-4">
                  {localComments.map((comment) => (
                    <motion.div
                      key={comment.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-slate-900/40 p-5 rounded-2xl border border-brand-border hover:border-blue-500/20 transition-all shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 text-xs font-bold">
                            {comment.name[0]}
                          </div>
                          <span className="font-bold text-sm text-slate-200">{comment.name}</span>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">{comment.email}</span>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed italic">"{comment.body}"</p>
                    </motion.div>
                  ))}
                  
                  {localComments.length === 0 && (
                    <div className="text-center py-10 bg-slate-900/20 rounded-2xl border border-dashed border-brand-border">
                      <p className="text-slate-500 text-sm font-medium">Bu maqolaga hali hech kim fikr bildirmagan.</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default PostCard;
