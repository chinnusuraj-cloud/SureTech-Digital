import React, { useState } from 'react';
import { blogPosts } from '../data';
import { Search, Calendar, User, Clock, ArrowLeft, ArrowRight, Share2, HelpCircle } from 'lucide-react';
import { BlogPost } from '../types';

export default function BlogView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Filter posts based on search criteria
  const filteredPosts = blogPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Read full post handler
  const handleReadPost = (post: BlogPost) => {
    setSelectedPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Back to archives list handler
  const handleBackToList = () => {
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedPost) {
    return (
      <div className="bg-white text-slate-700 font-sans pt-24 pb-20 overflow-x-hidden">
        
        {/* Breadcrumb / Back Navigation */}
        <div className="bg-slate-50 py-4 border-b border-slate-200/50">
          <div className="max-w-4xl mx-auto px-4 flex items-center justify-between text-xs">
            <button 
              onClick={handleBackToList}
              className="flex items-center gap-1.5 font-bold text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog Archives
            </button>
            <div className="text-slate-400">
              <span>Blog</span> / <span className="font-semibold text-slate-600">{selectedPost.category}</span>
            </div>
          </div>
        </div>

        {/* Full Article Content Reader */}
        <section className="py-12 sm:py-16">
          <article className="max-w-3xl mx-auto px-4 space-y-8 text-left">
            
            {/* Header section */}
            <div className="space-y-4">
              <span className="bg-blue-50 text-blue-700 text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-md inline-block">
                {selectedPost.category}
              </span>
              
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
                {selectedPost.title}
              </h1>

              {/* Author and Date metrics bar */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-slate-400" />
                  <span>By <span className="font-semibold text-slate-700">{selectedPost.author}</span></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>Published: {selectedPost.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>{selectedPost.readTime}</span>
                </div>
              </div>
            </div>

            {/* Main Featured Image */}
            <div className="h-64 sm:h-96 w-full rounded-2xl bg-slate-100 overflow-hidden shadow-sm">
              <img 
                src={selectedPost.image} 
                alt={selectedPost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Excerpt panel */}
            <div className="p-5 bg-blue-50/50 border-l-4 border-blue-600 rounded-r-xl text-slate-600 text-sm leading-relaxed italic">
              "{selectedPost.excerpt}"
            </div>

            {/* Full text content */}
            <div className="space-y-6 text-sm sm:text-base leading-relaxed text-slate-700 font-sans">
              <p>{selectedPost.content}</p>
              
              <h3 className="font-display font-bold text-lg text-slate-900 pt-4">Strategic Execution Guidelines</h3>
              <p>
                In order to implement these insights effectively, we advise brands to run a thorough site speed check first. Remove non-essential script elements, secure standard SSL layers, and map direct transactional user terms. By designing content flows paired with clear lead captures, you ensure that every organic impression translates into a strategic growth asset.
              </p>
              
              <p>
                If your internal teams lack the technical search mapping experience or bandwidth, feel free to contact Siddharth Varma or our campaign specialists at SureTech Digital. We will audit your current visibility metrics and draft a 6-month roadmap free of charge.
              </p>
            </div>

            {/* Footer tags and share options */}
            <div className="border-t border-slate-100 pt-6 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider self-center">Tags:</span>
                <span className="text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200/50 px-2.5 py-0.5 rounded-md">#MarketingStrategy</span>
                <span className="text-xs font-semibold text-slate-600 bg-slate-50 border border-slate-200/50 px-2.5 py-0.5 rounded-md">#SureTechDigital</span>
              </div>
              
              <button 
                onClick={() => alert("Link copied to clipboard! Share the knowledge.")}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
              >
                <Share2 className="w-4 h-4" /> Share Article
              </button>
            </div>

          </article>
        </section>

      </div>
    );
  }

  return (
    <div className="bg-white text-slate-700 font-sans pt-24 pb-20 overflow-x-hidden">
      
      {/* Archive Page Header */}
      <section className="bg-slate-50 py-16 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
            Our Insights
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
            The SureTech Digital Blog
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Read our verified guides, search tips, pay-per-click audit advice, and B2B growth blueprints written directly by our practitioners.
          </p>
        </div>
      </section>

      {/* Dynamic Search bar section */}
      <section className="py-6 bg-white border-b border-slate-100">
        <div className="max-w-xl mx-auto px-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search guides, keywords, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all shadow-inner"
            />
          </div>
        </div>
      </section>

      {/* Blog list Grid section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-bold text-slate-800">No Articles Found</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">Try checking your spelling or search for broader concepts like 'SEO' or 'Ads'.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="bg-blue-50 text-blue-600 font-semibold text-xs px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors"
              >
                Clear Search Query
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map(post => (
                <div 
                  key={post.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:border-blue-500 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Thumbnail banner */}
                    <div className="h-52 relative overflow-hidden bg-slate-100">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent" />
                      
                      {/* Topic category tag */}
                      <span className="absolute top-4 left-4 bg-white/95 text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm">
                        {post.category}
                      </span>
                    </div>

                    <div className="p-6 text-left space-y-3">
                      {/* Publish metadata */}
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-semibold font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {post.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {post.readTime}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Read action footer */}
                  <div className="p-6 pt-0 border-t border-slate-50 mt-4 text-left">
                    <button
                      onClick={() => handleReadPost(post)}
                      className="text-xs font-bold text-blue-600 group-hover:text-blue-700 flex items-center gap-1 hover:underline cursor-pointer group-hover:gap-2 transition-all"
                    >
                      Read Full Blueprint Article <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
