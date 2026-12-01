import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations, type Language } from '@/data/translations';

interface LanguageContextValue {
    language: Language;
    toggleLanguage: () => void;
    copy: (typeof translations)[Language];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>(() => {
        return localStorage.getItem('language') === 'en' ? 'en' : 'fr';
    });

    useEffect(() => {
        localStorage.setItem('language', language);
        document.documentElement.lang = language;
    }, [language]);

    const toggleLanguage = () => {
        setLanguage((current) => current === 'fr' ? 'en' : 'fr');
    };

    const value = useMemo(
        () => ({ language, toggleLanguage, copy: translations[language] }),
        [language],
    );

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = (): LanguageContextValue => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
