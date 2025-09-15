import React from 'react';
import { SUPPORTED_LANGUAGES } from '../constants';
import { Language } from '../types';
import Icon from './Icon';

interface LanguageSelectorProps {
  selectedLanguage: string;
  onLanguageChange: (languageId: string) => void;
  disabled: boolean;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguage, onLanguageChange, disabled }) => {
  return (
    <div className="w-full">
      <label htmlFor="language" className="block text-sm font-medium text-tg-text mb-1">
        Document Language
      </label>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Icon name="language" className="h-5 w-5 text-tg-hint" />
        </div>
        <select
          id="language"
          name="language"
          value={selectedLanguage}
          onChange={(e) => onLanguageChange(e.target.value)}
          disabled={disabled}
          className="block w-full rounded-md border-gray-300 dark:border-gray-600 bg-tg-secondary-bg text-tg-text py-2.5 pl-10 pr-10 text-base focus:border-primary focus:outline-none focus:ring-primary sm:text-sm disabled:opacity-75 disabled:bg-gray-100 dark:disabled:bg-gray-800"
        >
          {SUPPORTED_LANGUAGES.map((lang: Language) => (
            <option key={lang.id} value={lang.id} className="bg-white dark:bg-gray-900 text-black dark:text-white">
              {lang.name} ({lang.nativeName})
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default LanguageSelector;