import React, { useState, useEffect } from 'react';
import Icon from './Icon';

interface TranscriptionResultProps {
  text: string;
  status: 'idle' | 'loading' | 'success' | 'error';
}

const TranscriptionResult: React.FC<TranscriptionResultProps> = ({ text, status }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
  };

  const hasText = text && text.trim().length > 0;

  return (
    <div className="w-full">
        <div className="flex justify-between items-center mb-2">
             <label htmlFor="transcription" className="block text-sm font-medium text-tg-text">
                Transcription Result
             </label>
            {hasText && (
                 <button
                    onClick={handleCopy}
                    className="flex items-center px-3 py-1.5 text-sm rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-tg-bg focus:ring-primary"
                >
                    {copied ? (
                        <>
                            <Icon name="check" className="w-4 h-4 mr-1.5 text-green-500"/> 
                            <span>Copied!</span>
                        </>
                    ) : (
                         <>
                            <Icon name="copy" className="w-4 h-4 mr-1.5"/>
                            <span>Copy</span>
                         </>
                    )}
                </button>
            )}
        </div>
      <div className="relative w-full h-80">
        <textarea
          id="transcription"
          readOnly
          value={text}
          placeholder={
            status === 'loading'
              ? 'Transcribing in progress...'
              : 'The transcribed text will appear here.'
          }
          className="w-full h-full p-3 font-mono text-sm bg-tg-secondary-bg border border-gray-300 dark:border-gray-600 text-tg-text placeholder-tg-hint rounded-lg shadow-inner resize-none focus:ring-primary focus:border-primary"
          aria-live="polite"
        />
      </div>
    </div>
  );
};

export default TranscriptionResult;