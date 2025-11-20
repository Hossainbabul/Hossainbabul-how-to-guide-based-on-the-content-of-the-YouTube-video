import React, { useState } from 'react';
import { Header } from './components/Header';
import { UrlInput } from './components/UrlInput';
import { GuideViewer } from './components/GuideViewer';
import { generateStudyGuide } from './services/geminiService';
import { AppState, GuideContent } from './types';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [guideContent, setGuideContent] = useState<GuideContent | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGenerate = async (url: string) => {
    setAppState(AppState.LOADING);
    setErrorMessage(null);
    
    try {
      const content = await generateStudyGuide(url);
      setGuideContent(content);
      setAppState(AppState.SUCCESS);
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || "Something went wrong while analyzing the video.");
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setGuideContent(null);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-grow flex flex-col">
        {appState === AppState.IDLE || appState === AppState.LOADING || appState === AppState.ERROR ? (
          <div className="flex-grow flex flex-col items-center pt-10 sm:pt-20">
            <UrlInput onGenerate={handleGenerate} appState={appState} />
            
            {/* Features Grid */}
            <div className="max-w-5xl mx-auto mt-20 px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center no-print opacity-80">
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 text-2xl">📝</div>
                <h3 className="font-semibold text-slate-900 mb-2">Instant Summaries</h3>
                <p className="text-sm text-slate-500">Get the core message without watching hours of footage.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                 <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600 text-2xl">🪜</div>
                <h3 className="font-semibold text-slate-900 mb-2">Step-by-Step</h3>
                <p className="text-sm text-slate-500">Perfect for tutorials, DIY, and cooking videos.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                 <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 text-2xl">🧠</div>
                <h3 className="font-semibold text-slate-900 mb-2">Study Prompts</h3>
                <p className="text-sm text-slate-500">Reinforce your learning with AI-generated quiz questions.</p>
              </div>
            </div>

            {appState === AppState.ERROR && (
              <div className="mt-8 mx-auto max-w-md w-full px-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                  <AlertCircle className="text-red-500 mt-0.5 mr-3 flex-shrink-0" size={20} />
                  <div>
                    <h3 className="text-red-800 font-medium text-sm">Generation Failed</h3>
                    <p className="text-red-600 text-sm mt-1">{errorMessage}</p>
                    <button 
                      onClick={handleReset}
                      className="text-red-700 text-sm font-semibold mt-2 hover:underline"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          guideContent && <GuideViewer content={guideContent} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default App;
