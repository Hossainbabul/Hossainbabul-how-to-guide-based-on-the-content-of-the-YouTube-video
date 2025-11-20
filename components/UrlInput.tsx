import React, { useState, useCallback } from 'react';
import { Youtube, ArrowRight, Loader2 } from 'lucide-react';
import { AppState } from '../types';

interface UrlInputProps {
  onGenerate: (url: string) => void;
  appState: AppState;
}

export const UrlInput: React.FC<UrlInputProps> = ({ onGenerate, appState }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  const validateUrl = (input: string) => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/;
    return youtubeRegex.test(input);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a valid YouTube URL');
      return;
    }
    if (!validateUrl(url)) {
      setError('That doesn\'t look like a valid YouTube URL');
      return;
    }
    setError(null);
    onGenerate(url);
  };

  const isLoading = appState === AppState.LOADING;

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 px-4 no-print">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
          Turn Videos into <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-purple-600">Study Guides</span>
        </h2>
        <p className="text-slate-500 text-lg max-w-lg mx-auto">
          Paste a YouTube URL below and let AI create a step-by-step guide, summary, and study prompts in seconds.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-400 to-purple-400 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
        <div className="relative bg-white rounded-xl shadow-xl p-2 flex flex-col sm:flex-row gap-2 border border-slate-100">
          <div className="flex-1 flex items-center pl-3 pr-2 py-1">
            <Youtube className="text-red-500 mr-3 flex-shrink-0" size={24} />
            <input
              type="text"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full bg-transparent border-none focus:ring-0 text-slate-800 placeholder-slate-400 text-lg py-2"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className={`
              px-6 py-3 rounded-lg font-semibold text-white flex items-center justify-center min-w-[140px] transition-all duration-200
              ${isLoading 
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-brand-600 hover:bg-brand-700 shadow-md hover:shadow-lg active:transform active:scale-95'
              }
            `}
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={20} />
                <span>Thinking...</span>
              </>
            ) : (
              <>
                <span>Generate</span>
                <ArrowRight className="ml-2" size={20} />
              </>
            )}
          </button>
        </div>
      </form>
      {error && (
        <p className="text-red-500 mt-3 text-center text-sm font-medium bg-red-50 py-1 px-3 rounded-full inline-block mx-auto animate-pulse">
          {error}
        </p>
      )}
    </div>
  );
};
