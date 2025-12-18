
import React from 'react';
import { KeywordDetail, SentimentType } from '../types';

interface Props {
  text: string;
  keywords: KeywordDetail[];
}

export const KeywordHighlighter: React.FC<Props> = ({ text, keywords }) => {
  if (!keywords || keywords.length === 0) {
    return <span className="text-black font-medium">{text}</span>;
  }

  // Create a regex pattern to match keywords (case-insensitive)
  // Sort by length to prioritize longer phrases
  const sortedKeywords = [...keywords].sort((a, b) => b.text.length - a.text.length);
  
  // Create pattern string, escaping special regex chars
  const patternString = sortedKeywords
    .map(k => k.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');

  if (!patternString) return <span className="text-black font-medium">{text}</span>;

  const pattern = new RegExp(`(${patternString})`, 'gi');
  const parts = text.split(pattern);

  const getBadgeStyle = (sentiment: SentimentType) => {
    switch (sentiment) {
      case SentimentType.POSITIVE: 
        return 'bg-green-200 text-green-900 border-green-800 hover:bg-green-300';
      case SentimentType.NEGATIVE: 
        return 'bg-red-200 text-red-900 border-red-800 hover:bg-red-300';
      default: 
        return 'bg-slate-200 text-slate-800 border-slate-600 hover:bg-slate-300';
    }
  };

  return (
    <div className="leading-[2.5rem] text-black">
      {parts.map((part, index) => {
        // Find specific keyword data for this part
        const match = sortedKeywords.find(k => k.text.toLowerCase() === part.toLowerCase());
        
        if (match) {
          return (
            <span
              key={index}
              className={`inline-block px-1.5 py-0.5 mx-1 text-sm font-bold rounded-md border-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.1)] transition-all transform hover:-translate-y-0.5 cursor-help ${getBadgeStyle(match.sentiment)}`}
              title={`${match.sentiment} Indicator: ${match.text}`}
            >
              {part}
            </span>
          );
        }
        return <span key={index} className="text-black font-medium">{part}</span>;
      })}
    </div>
  );
};
