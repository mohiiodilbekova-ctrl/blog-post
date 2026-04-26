import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';

interface CommentFormProps {
  onAddComment: (comment: string) => void;
}

export default function CommentForm({ onAddComment }: CommentFormProps) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-3">
      <input
        type="text"
        id="comment-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Fikringizni yozing..."
        className="flex-1 px-5 py-3 rounded-xl dark-input"
      />
      <motion.button
        whileHover={{ scale: 1.05, backgroundColor: "#2563eb" }}
        whileTap={{ scale: 0.95 }}
        type="submit"
        id="send-comment-btn"
        className="bg-blue-600 text-white w-14 rounded-xl hover:bg-blue-500 transition-all flex items-center justify-center shadow-lg shadow-blue-600/20"
      >
        <Send size={20} />
      </motion.button>
    </form>
  );
}
