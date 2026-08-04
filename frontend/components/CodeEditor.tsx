'use client';

import React, { useRef } from 'react';
import { RotateCcw, Code } from 'lucide-react';

interface CodeEditorProps {
  value: string;
  onChange: (val: string) => void;
  language?: string;
  starterCode?: string;
  disabled?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  value,
  onChange,
  language = 'javascript',
  starterCode,
  disabled = false,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      const newValue = value.substring(0, start) + '  ' + value.substring(end);
      onChange(newValue);

      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }, 0);
    }
  };

  const lineCount = value.split('\n').length;
  const lineNumbers = Array.from({ length: Math.max(lineCount, 12) }, (_, i) => i + 1);

  return (
    <div className="flex flex-col h-full bg-slate-900 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl overflow-hidden font-mono text-sm shadow-inner">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center space-x-2">
          <Code className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
          <span className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">{language}</span>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <span className="text-slate-500 dark:text-slate-400">{lineCount} lines</span>
        </div>
        {starterCode && (
          <button
            onClick={() => onChange(starterCode)}
            disabled={disabled}
            className="flex items-center space-x-1 hover:text-slate-900 dark:hover:text-white transition disabled:opacity-50 text-slate-500 dark:text-slate-400 font-sans font-medium"
            title="Reset to starter code"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Code</span>
          </button>
        )}
      </div>

      {/* Editor Body */}
      <div className="flex flex-1 relative overflow-auto bg-slate-900 dark:bg-slate-950">
        {/* Line Numbers */}
        <div className="select-none py-3 px-3 text-right bg-slate-950/90 border-r border-slate-800 text-slate-500 font-mono text-xs w-12 shrink-0">
          {lineNumbers.map((num) => (
            <div key={num} className="leading-6">
              {num}
            </div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          spellCheck={false}
          className="flex-1 py-3 px-4 bg-transparent text-slate-100 focus:outline-none resize-none font-mono text-sm leading-6 tracking-wide tab-size-2 placeholder:text-slate-600"
          placeholder="// Write your solution code here..."
        />
      </div>
    </div>
  );
};
