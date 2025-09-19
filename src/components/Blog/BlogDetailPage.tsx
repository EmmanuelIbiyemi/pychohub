import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Heart, MessageCircle, Share2, User, Send } from 'lucide-react';
import { mockBlogs, mockComments } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';
import { format } from 'date-fns';

const BlogDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  
  const blog = mockBlogs.find(b => b.id === id);
  const comments = mockComments.filter(c => c.blogPostId === id);
  
  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog post not found</h1>
          <Link to="/blogs" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Back to all blogs
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;
    
    // In a real app, this would be an API call
    console.log('New comment:', newComment);
    setNewComment('');
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    // In a real app, this would be an API call
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link
        to="/blogs"
        className="inline-flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to all blogs</span>
      </Link>

      {/* Article Header */}
      <header className="mb-8">
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.tags.map((tag) => (
            <span key={tag} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
              {tag}
            </span>
          ))}
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
          {blog.title}
        </h1>
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <img
              src={blog.author.avatar}
              alt={blog.author.name}
              className="h-12 w-12 rounded-full border-2 border-gray-200"
            />
            <div>
              <p className="font-semibold text-gray-900">{blog.author.name}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{format(blog.createdAt, 'MMM dd, yyyy')}</span>
                </div>
                <span>•</span>
                <span>5 min read</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                isLiked
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{blog.likes + (isLiked ? 1 : 0)}</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="prose prose-lg max-w-none mb-12">
        <div className="text-gray-700 leading-relaxed whitespace-pre-line">
          {blog.content}
        </div>
      </article>

      {/* Author Bio */}
      <div className="bg-gray-50 rounded-xl p-6 mb-12">
        <div className="flex items-start space-x-4">
          <img
            src={blog.author.avatar}
            alt={blog.author.name}
            className="h-16 w-16 rounded-full border-2 border-gray-200 flex-shrink-0"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">About {blog.author.name}</h3>
            <p className="text-gray-600 mb-3">{blog.author.bio}</p>
            <p className="text-sm text-gray-500">
              Member since {format(blog.author.joinedAt, 'MMMM yyyy')}
            </p>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Comments ({comments.length})
          </h2>
        </div>

        {/* Comment Form */}
        {user ? (
          <form onSubmit={handleSubmitComment} className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-start space-x-4">
              <img
                src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`}
                alt={user.name}
                className="h-10 w-10 rounded-full border-2 border-gray-200 flex-shrink-0"
              />
              <div className="flex-1 space-y-4">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share your thoughts..."
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={!newComment.trim()}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="h-4 w-4" />
                    <span>Post Comment</span>
                  </button>
                </div>
              </div>
            </div>
          </form>
        ) : (
          <div className="bg-gray-50 rounded-xl p-6 text-center">
            <p className="text-gray-600 mb-4">Please sign in to leave a comment</p>
            <Link
              to="/login"
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <User className="h-4 w-4" />
              <span>Sign In</span>
            </Link>
          </div>
        )}

        {/* Comments List */}
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start space-x-4">
                <img
                  src={comment.author.avatar}
                  alt={comment.author.name}
                  className="h-10 w-10 rounded-full border-2 border-gray-200 flex-shrink-0"
                />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-gray-900">{comment.author.name}</h4>
                    <span className="text-gray-500">•</span>
                    <span className="text-sm text-gray-500">
                      {format(comment.createdAt, 'MMM dd, yyyy')}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{comment.content}</p>
                  <div className="flex items-center space-x-4 pt-2">
                    <button className="flex items-center space-x-1 text-gray-500 hover:text-red-600 transition-colors">
                      <Heart className="h-4 w-4" />
                      <span className="text-sm">{comment.likes}</span>
                    </button>
                    <button className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
                      Reply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {comments.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <MessageCircle className="h-16 w-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg">No comments yet</p>
            <p>Be the first to share your thoughts!</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default BlogDetailPage;