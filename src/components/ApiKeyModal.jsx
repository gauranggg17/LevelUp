import React, { useState } from 'react';
import { X, Key, Sparkles, CheckCircle2, AlertCircle, Trash2, Info } from 'lucide-react';
import { getStoredApiKey, saveStoredApiKey } from '../services/storageService';

export default function ApiKeyModal({ onClose, onSaveKey, currentKey }) {
  const [inputKey, setInputKey] = useState(currentKey || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    onSaveKey(inputKey.trim());
    setSavedSuccess(true);
    setTimeout(() => {
      onClose();
    }, 800);
  };

  const handleClear = () => {
    setInputKey('');
    onSaveKey('');
    setSavedSuccess(true);
    setTimeout(() => {
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Key className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-tight">
                LLM API Configuration
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                Connect your Google Gemini API Key for live AI generation
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Informational Callout */}
        <div className="bg-slate-950/80 border border-slate-800 p-4 rounded-2xl space-y-2 text-xs text-slate-300">
          <div className="flex items-center gap-1.5 font-bold text-indigo-300">
            <Info className="w-4 h-4 text-indigo-400" />
            <span>How LevelUp API connection works</span>
          </div>
          <p className="leading-relaxed">
            Your key is saved locally in your browser’s <code className="text-emerald-300">localStorage</code>. It is never sent to any backend server. Without a key, LevelUp seamlessly uses high-quality built-in fallback lessons and quizzes!
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Gemini API Key (API Key format: AIzaSy...)
            </label>
            <input
              type="password"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder="Paste your Gemini API key here..."
              className="w-full px-4 py-3.5 rounded-2xl bg-slate-950 border border-slate-700 focus:border-emerald-500 text-white placeholder-slate-500 text-sm font-mono outline-none transition-all"
            />
          </div>

          {savedSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>API key configuration updated successfully!</span>
            </div>
          )}

          <div className="pt-2 flex items-center justify-between gap-3">
            {currentKey && (
              <button
                type="button"
                onClick={handleClear}
                className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-bold text-xs border border-rose-500/30 flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Use Fallback Mode</span>
              </button>
            )}

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-500/25 transition-all"
              >
                Save Connection
              </button>
            </div>
          </div>
        </form>

      </div>

    </div>
  );
}
