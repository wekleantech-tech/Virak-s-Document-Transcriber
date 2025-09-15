import React, { useState, useCallback } from 'react';
import FileUpload from './components/FileUpload';
import LanguageSelector from './components/LanguageSelector';
import TranscriptionResult from './components/TranscriptionResult';
import Spinner from './components/Spinner';
import Logo from './components/Logo';
import History from './components/History';
import { transcribeDocument } from './services/geminiService';
import { Status, TranscriptionHistoryItem } from './types';
import { SUPPORTED_LANGUAGES } from './constants';
import { useTelegram } from './hooks/useTelegram';
import { useHistory } from './hooks/useHistory';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [language, setLanguage] = useState<string>(SUPPORTED_LANGUAGES[0].id);
  const [transcription, setTranscription] = useState<string>('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  
  useTelegram();
  const { history, addHistoryItem, deleteHistoryItem, clearHistory } = useHistory();

  const handleFileSelect = useCallback((selectedFile: File) => {
    setFile(selectedFile);
    setStatus('idle');
    setTranscription('');
    setError(null);
  }, []);

  const handleFileClear = useCallback(() => {
    setFile(null);
    setStatus('idle');
    setTranscription('');
    setError(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!file) {
      return;
    }
    setError(null);
    setStatus('loading');
    setTranscription('');

    const result = await transcribeDocument(file, language);
    
    if (result.startsWith('Error:')) {
        setStatus('error');
        setError(result);
        setTranscription('');
    } else {
        setStatus('success');
        setTranscription(result);
        addHistoryItem({ fileName: file.name, text: result });
    }
  }, [file, language, addHistoryItem]);

  const handleSelectHistoryItem = useCallback((item: TranscriptionHistoryItem) => {
    setFile(null);
    setTranscription(item.text);
    setStatus('idle');
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isLoading = status === 'loading';

  return (
    <div className="p-4 space-y-6">
        <header className="flex flex-col items-center space-y-3 text-center">
          <Logo className="h-12 w-12 text-primary" />
          <div>
            <h1 className="text-xl font-bold text-tg-text">Document Transcriber</h1>
            <p className="text-sm text-tg-hint mt-1">
              Extract text from images or PDFs in English or Khmer.
            </p>
          </div>
        </header>
        
        <div className="space-y-4">
            <FileUpload onFileSelect={handleFileSelect} selectedFile={file} onFileClear={handleFileClear} disabled={isLoading} />
            <LanguageSelector selectedLanguage={language} onLanguageChange={setLanguage} disabled={isLoading} />
        </div>
        
        <button
            type="button"
            onClick={handleSubmit}
            disabled={!file || isLoading}
            className="w-full flex justify-center items-center px-4 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-tg-button-text bg-tg-button hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-tg-bg focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
        >
            {isLoading ? (
                <>
                    <Spinner />
                    <span className="ml-2">Transcribing...</span>
                </>
            ) : (
                'Transcribe Document'
            )}
        </button>

        {status === 'error' && error && <p className="mt-2 text-sm text-center text-red-600">{error}</p>}

        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <TranscriptionResult text={transcription} status={status} />
        </div>

        <History
            history={history}
            onSelectItem={handleSelectHistoryItem}
            onDeleteItem={deleteHistoryItem}
            onClearAll={clearHistory}
        />
    </div>
  );
};

export default App;
