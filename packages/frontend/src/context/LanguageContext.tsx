import React, { createContext, useContext, useEffect, useState } from 'react';

type LanguageCode = 'en' | 'hi' | 'te' | 'ta' | 'kn';

interface LanguageContextType {
    language: LanguageCode;
    setLanguage: (lang: LanguageCode) => void;
    t: (key: string) => string;
}

const translations: Record<LanguageCode, Record<string, string>> = {
    en: {
        'settings.title': 'Settings',
        'settings.subtitle': 'Manage your account and app preferences',
        'settings.account': 'Account',
        'settings.profile': 'Profile Settings',
        'settings.profile_desc': 'Update your personal information',
        'settings.password': 'Change Password',
        'settings.password_desc': 'Update your account password',
        'settings.preferences': 'Preferences',
        'settings.notifications': 'Notifications',
        'settings.notifications_desc': 'Manage notification preferences',
        'settings.appearance': 'Appearance',
        'settings.appearance_desc': 'Choose your theme preference',
        'settings.language': 'Language',
        'settings.privacy': 'Privacy & Security',
        'settings.privacy_desc': 'Control your data and privacy',
        'settings.support': 'Support',
        'settings.help': 'Help & Support',
        'settings.help_desc': 'Get help and contact support',
        'settings.danger': 'Danger Zone',
        'settings.logout': 'Logout',
        'settings.logout_desc': 'Sign out of your account',
        'settings.delete': 'Delete Account',
        'settings.delete_desc': 'Permanently delete your account',
        'common.save': 'Save Changes',
        'common.cancel': 'Cancel',
        'common.confirm': 'Confirm'
    },
    hi: {
        'settings.title': 'सेटिंग्स',
        'settings.subtitle': 'अपने खाते और ऐप प्राथमिकताओं को प्रबंधित करें',
        'settings.account': 'खाता',
        'settings.profile': 'प्रोफ़ाइल सेटिंग्स',
        'settings.profile_desc': 'अपनी व्यक्तिगत जानकारी अपडेट करें',
        'settings.password': 'पासवर्ड बदलें',
        'settings.password_desc': 'अपना खाता पासवर्ड अपडेट करें',
        'settings.preferences': 'वरीयताएँ',
        'settings.notifications': 'अधिसूचनाएं',
        'settings.notifications_desc': 'अधिसूचना वरीयताओं को प्रबंधित करें',
        'settings.appearance': 'दिखावट',
        'settings.appearance_desc': 'अपनी थीम पसंद चुनें',
        'settings.language': 'भाषा',
        'settings.privacy': 'गोपनीयता और सुरक्षा',
        'settings.privacy_desc': 'अपने डेटा और गोपनीयता को नियंत्रित करें',
        'settings.support': 'सहायता',
        'settings.help': 'सहायता और समर्थन',
        'settings.help_desc': 'सहायता प्राप्त करें और समर्थन से संपर्क करें',
        'settings.danger': 'खतरे का क्षेत्र',
        'settings.logout': 'लॉगआउट',
        'settings.logout_desc': 'अपने खाते से साइन आउट करें',
        'settings.delete': 'खाता हटाएं',
        'settings.delete_desc': 'अपने खाते को स्थायी रूप से हटाएं',
        'common.save': 'परिवर्तन सहेजें',
        'common.cancel': 'रद्द करें',
        'common.confirm': 'पुष्टि करें'
    },
    te: {
        'settings.title': 'సెట్టింగ్స్',
        'settings.subtitle': 'మీ ఖాతా మరియు యాప్ ప్రాధాన్యతలను నిర్వహించండి',
        'settings.account': 'ఖాతా',
        'settings.profile': 'ప్రొఫైల్ సెట్టింగ్స్',
        'settings.profile_desc': 'మీ వ్యక్తిగత సమాచారాన్ని నవీకరించండి',
        'settings.password': 'పాస్‌వర్డ్ మార్చు',
        'settings.password_desc': 'మీ ఖాతా పాస్‌వర్డ్‌ను నవీకరించండి',
        'settings.preferences': 'ప్రాధాన్యతలు',
        'settings.notifications': 'నోటిఫికేషన్లు',
        'settings.notifications_desc': 'నోటిఫికేషన్ ప్రాధాన్యతలను నిర్వహించండి',
        'settings.appearance': 'ప్రదర్శన',
        'settings.appearance_desc': 'మీ థీమ్ ప్రాధాన్యతను ఎంచుకోండి',
        'settings.language': 'భాష',
        'settings.privacy': 'గోప్యత & భద్రత',
        'settings.privacy_desc': 'మీ డేటా మరియు గోప్యతను నియంత్రించండి',
        'settings.support': 'మద్దతు',
        'settings.help': 'సహాయం & మద్దతు',
        'settings.help_desc': 'సహాయం పొందండి మరియు మద్దతును సంప్రదించండి',
        'settings.danger': 'డేంజర్ జోన్',
        'settings.logout': 'లాగ్అవుట్',
        'settings.logout_desc': 'మీ ఖాతా నుండి నిష్క్రమించండి',
        'settings.delete': 'ఖాతాను తొలగించు',
        'settings.delete_desc': 'మీ ఖాతాను శాశ్వతంగా తొలగించండి',
        'common.save': 'మార్పులను సేవ్ చేయి',
        'common.cancel': 'రద్దు చేయి',
        'common.confirm': 'ధృవీకరించు'
    },
    ta: {
        'settings.title': 'அமைப்புகள்',
        'settings.subtitle': 'உங்கள் கணக்கு மற்றும் ஆப் விருப்பங்களை நிர்வகிக்கவும்',
        'settings.account': 'கணக்கு',
        'settings.profile': 'சுயவிவர அமைப்புகள்',
        'settings.profile_desc': 'உங்கள் தனிப்பட்ட தகவலைப் புதுப்பிக்கவும்',
        'settings.password': 'கடவுச்சொல்லை மாற்றவும்',
        'settings.password_desc': 'உங்கள் கணக்கு கடவுச்சொல்லைப் புதுப்பிக்கவும்',
        'settings.preferences': 'விருப்பத்தேர்வுகள்',
        'settings.notifications': 'அறிவிப்புகள்',
        'settings.notifications_desc': 'அறிவிப்பு விருப்பங்களை நிர்வகிக்கவும்',
        'settings.appearance': 'தோற்றம்',
        'settings.appearance_desc': 'உங்கள் தீம் விருப்பத்தைத் தேர்வு செய்யவும்',
        'settings.language': 'மொழி',
        'settings.privacy': 'தனியுரிமை மற்றும் பாதுகாப்பு',
        'settings.privacy_desc': 'உங்கள் தரவு மற்றும் தனியுரிமையைக் கட்டுப்படுத்தவும்',
        'settings.support': 'ஆதரவு',
        'settings.help': 'உதவி மற்றும் ஆதரவு',
        'settings.help_desc': 'உதவி பெறவும் மற்றும் ஆதரவைத் தொடர்பு கொள்ளவும்',
        'settings.danger': 'ஆபத்தான பகுதி',
        'settings.logout': 'வெளியேறு',
        'settings.logout_desc': 'உங்கள் கணக்கிலிருந்து வெளியேறவும்',
        'settings.delete': 'கணக்கை நீக்கு',
        'settings.delete_desc': 'உங்கள் கணக்கை நிரந்தரமாக நீக்கவும்',
        'common.save': 'மாற்றங்களைச் சேமிக்கவும்',
        'common.cancel': 'ரத்துசெய்',
        'common.confirm': 'உறுதிப்படுத்தவும்'
    },
    kn: {
        'settings.title': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
        'settings.subtitle': 'ನಿಮ್ಮ ಖಾತೆ ಮತ್ತು ಅಪ್ಲಿಕೇಶನ್ ಆದ್ಯತೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
        'settings.account': 'ಖಾತೆ',
        'settings.profile': 'ಪ್ರೊಫೈಲ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
        'settings.profile_desc': 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ನವೀಕರಿಸಿ',
        'settings.password': 'ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ',
        'settings.password_desc': 'ನಿಮ್ಮ ಖಾತೆಯ ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಿ',
        'settings.preferences': 'ಆದ್ಯತೆಗಳು',
        'settings.notifications': 'ಅಧಿಸೂಚನೆಗಳು',
        'settings.notifications_desc': 'ಅಧಿಸೂಚನೆ ಆದ್ಯತೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
        'settings.appearance': 'ಗೋಚರತೆ',
        'settings.appearance_desc': 'ನಿಮ್ಮ ಥೀಮ್ ಆದ್ಯತೆಯನ್ನು ಆರಿಸಿ',
        'settings.language': 'ಭಾಷೆ',
        'settings.privacy': 'ಗೌಪ್ಯತೆ ಮತ್ತು ಭದ್ರತೆ',
        'settings.privacy_desc': 'ನಿಮ್ಮ ಡೇಟಾ ಮತ್ತು ಗೌಪ್ಯತೆಯನ್ನು ನಿಯಂತ್ರಿಸಿ',
        'settings.support': 'ಬೆಂಬಲ',
        'settings.help': 'ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ',
        'settings.help_desc': 'ಸಹಾಯ ಪಡೆಯಿರಿ ಮತ್ತು ಬೆಂಬಲವನ್ನು ಸಂಪರ್ಕಿಸಿ',
        'settings.danger': 'ಡೇಂಜರ್ ಝೋನ್',
        'settings.logout': 'ಲಾಗ್ ಔಟ್',
        'settings.logout_desc': 'ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಸೈನ್ ಔಟ್ ಮಾಡಿ',
        'settings.delete': 'ಖಾತೆಯನ್ನು ಅಳಿಸಿ',
        'settings.delete_desc': 'ನಿಮ್ಮ ಖಾತೆಯನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಿ',
        'common.save': 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
        'common.cancel': 'ರದ್ದುಗೊಳಿಸಿ',
        'common.confirm': 'ದೃಢೀಕರಿಸಿ'
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<LanguageCode>('en');

    useEffect(() => {
        const savedLang = localStorage.getItem('language') as LanguageCode;
        if (savedLang && translations[savedLang]) {
            setLanguageState(savedLang);
        }
    }, []);

    const setLanguage = (lang: LanguageCode) => {
        setLanguageState(lang);
        localStorage.setItem('language', lang);
    };

    const t = (key: string): string => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
