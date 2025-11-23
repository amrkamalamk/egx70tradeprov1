
import React, { useEffect, useState } from 'react';
import { fetchMarketNews } from '../services/geminiService';
import { NewsItem } from '../types';
import { ExternalLink, Clock, Newspaper, Loader2, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import clsx from 'clsx';

interface NewsFeedProps {
  compact?: boolean;
}

const NewsFeed: React.FC<NewsFeedProps> = ({ compact = false }) => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  const loadNews = async () => {
    setLoading(true);
    const items = await fetchMarketNews();
    setNews(items);
    setLoading(false);
  };

  useEffect(() => {
    loadNews();
  }, []);

  // If not compact (main page view), show full header without collapse
  if (!compact) {
    return (
        <div className="max-w-4xl mx-auto w-full">
            <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-2">EGX70 News Feed</h2>
            <p className="text-slate-400">Real-time updates from top financial sources.</p>
            </div>
            {/* ... (rest of full view logic omitted for brevity, assuming used in sidebar mostly now) ... */}
             {loading && news.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-2" />
                <p className="text-xs text-slate-500">Loading...</p>
                </div>
            ) : (
                 <div className="space-y-3">
                    {news.map((item, idx) => (
                        <div key={idx} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5">
                            {/* Full card content */}
                            <div className="flex justify-between items-start gap-3">
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-white mb-1 text-lg">
                                        <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
                                    </h3>
                                    <p className="text-slate-400 text-sm mt-2">{item.summary}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                 </div>
            )}
        </div>
    );
  }

  // Sidebar