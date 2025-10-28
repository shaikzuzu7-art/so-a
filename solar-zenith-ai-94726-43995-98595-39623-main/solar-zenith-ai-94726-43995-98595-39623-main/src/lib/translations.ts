export type Language = 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'mr' | 'gu' | 'kn' | 'ml' | 'pa';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Hero section
    'hero.title': 'AI-Powered Solar Panel Verification',
    'hero.tagline': 'Advanced Image Analysis for Solar Installations',
    'hero.feature1': 'AI Analysis',
    'hero.feature2': 'Instant Results',
    'hero.feature3': 'Expert Recommendations',
    
    // Upload section
    'upload.title': 'Upload Your Solar Panel Image',
    'upload.subtitle': 'Get instant AI-powered analysis and recommendations',
    'upload.dragDrop': 'Drag & drop an image here, or click to select',
    'upload.formats': 'Supports JPG, PNG, WebP (Max 10MB)',
    
    // Buttons
    'button.analyze': 'Analyze Installation',
    'button.reset': 'Upload New Image',
    'button.searchProducts': 'Search Products',
    'button.viewProduct': 'View Product',
    'button.detailed': 'Detailed View',
    'button.compact': 'Compact View',
    
    // Analysis
    'analysis.title': 'Analysis Results',
    'analysis.summary': 'Summary',
    'analysis.recommendations': 'Recommendations',
    'analysis.mistakes': 'Issues Found',
    'analysis.equipment': 'Equipment Suggestions',
    'analysis.contacts': 'Solar Companies',
    'analysis.angles': 'Angle Optimization',
    'analysis.pricing': 'Price Estimates',
    
    // Messages
    'message.analyzing': 'Analyzing your solar installation...',
    'message.success': 'Analysis complete!',
    'message.error': 'Failed to analyze image. Please try again.',
    'message.noImage': 'Please upload an image first',
    
    // Product search
    'search.title': 'Search Solar Products',
    'search.placeholder': 'Search for solar panels, inverters, mounting systems...',
    'search.searching': 'Searching products from Amazon.in and Flipkart...',
    'search.noResults': 'No products found. Try different keywords.',
    
    // Voice assistant
    'voice.listening': 'Listening...',
    'voice.speak': 'Speak Now',
    'voice.stop': 'Stop',
    'voice.processing': 'Processing...',
    
    // How to use
    'howto.title': 'How to Use SolarVerify',
    'howto.step1': 'Upload Image',
    'howto.step1desc': 'Take a clear photo of your solar installation',
    'howto.step2': 'AI Analysis',
    'howto.step2desc': 'Our AI analyzes panel placement, angles, and potential issues',
    'howto.step3': 'Get Recommendations',
    'howto.step3desc': 'Receive expert suggestions and equipment recommendations',
    
    // Calculator
    'calc.title': 'Solar Panel Calculator',
    'calc.subtitle': 'Calculate how many solar panels you need based on your rooftop area',
    'calc.areaLabel': 'Available Rooftop Area (in square meters)',
    'calc.calculate': 'Calculate',
    'calc.panelsNeeded': 'Solar Panels Needed',
    'calc.capacity': 'Total Capacity',
    'calc.cost': 'Estimated Installation Cost',
    'calc.note': 'Note',
    
    // Upload
    'upload.general': 'General Installation',
    'upload.mounting': 'Structural Mounting',
    'upload.wiring': 'Wiring Management',
    'upload.angle': 'Panel Angle',
    'upload.camera': 'Capture with Camera',
    'upload.drop': 'Drop your image here',
  },
  hi: {
    // Hero section
    'hero.title': 'एआई-संचालित सोलर पैनल सत्यापन',
    'hero.tagline': 'सोलर स्थापनाओं के लिए उन्नत छवि विश्लेषण',
    'hero.feature1': 'एआई विश्लेषण',
    'hero.feature2': 'तुरंत परिणाम',
    'hero.feature3': 'विशेषज्ञ सिफारिशें',
    
    // Upload section
    'upload.title': 'अपनी सोलर पैनल छवि अपलोड करें',
    'upload.subtitle': 'तुरंत एआई-संचालित विश्लेषण और सिफारिशें प्राप्त करें',
    'upload.dragDrop': 'यहां एक छवि खींचें और छोड़ें, या चुनने के लिए क्लिक करें',
    'upload.formats': 'JPG, PNG, WebP समर्थित (अधिकतम 10MB)',
    
    // Buttons
    'button.analyze': 'स्थापना का विश्लेषण करें',
    'button.reset': 'नई छवि अपलोड करें',
    'button.searchProducts': 'उत्पाद खोजें',
    'button.viewProduct': 'उत्पाद देखें',
    'button.detailed': 'विस्तृत दृश्य',
    'button.compact': 'संक्षिप्त दृश्य',
    
    // Analysis
    'analysis.title': 'विश्लेषण परिणाम',
    'analysis.summary': 'सारांश',
    'analysis.recommendations': 'सिफारिशें',
    'analysis.mistakes': 'समस्याएं मिलीं',
    'analysis.equipment': 'उपकरण सुझाव',
    'analysis.contacts': 'सोलर कंपनियां',
    'analysis.angles': 'कोण अनुकूलन',
    'analysis.pricing': 'मूल्य अनुमान',
    
    // Messages
    'message.analyzing': 'आपकी सोलर स्थापना का विश्लेषण किया जा रहा है...',
    'message.success': 'विश्लेषण पूर्ण!',
    'message.error': 'छवि का विश्लेषण करने में विफल। कृपया पुनः प्रयास करें।',
    'message.noImage': 'कृपया पहले एक छवि अपलोड करें',
    
    // Product search
    'search.title': 'सोलर उत्पाद खोजें',
    'search.placeholder': 'सोलर पैनल, इन्वर्टर, माउंटिंग सिस्टम खोजें...',
    'search.searching': 'Amazon.in और Flipkart से उत्पाद खोजे जा रहे हैं...',
    'search.noResults': 'कोई उत्पाद नहीं मिला। अलग कीवर्ड आज़माएं।',
    
    // Voice assistant
    'voice.listening': 'सुन रहे हैं...',
    'voice.speak': 'अभी बोलें',
    'voice.stop': 'रोकें',
    'voice.processing': 'प्रक्रिया जारी है...',
    
    // How to use
    'howto.title': 'SolarVerify का उपयोग कैसे करें',
    'howto.step1': 'छवि अपलोड करें',
    'howto.step1desc': 'अपनी सोलर स्थापना की स्पष्ट तस्वीर लें',
    'howto.step2': 'एआई विश्लेषण',
    'howto.step2desc': 'हमारा एआई पैनल प्लेसमेंट, कोण और संभावित समस्याओं का विश्लेषण करता है',
    'howto.step3': 'सिफारिशें प्राप्त करें',
    'howto.step3desc': 'विशेषज्ञ सुझाव और उपकरण सिफारिशें प्राप्त करें',
    
    // Calculator
    'calc.title': 'सोलर पैनल कैलकुलेटर',
    'calc.subtitle': 'अपनी छत के क्षेत्र के आधार पर आवश्यक सोलर पैनलों की संख्या की गणना करें',
    'calc.areaLabel': 'उपलब्ध छत क्षेत्र (वर्ग मीटर में)',
    'calc.calculate': 'गणना करें',
    'calc.panelsNeeded': 'आवश्यक पैनल',
    'calc.capacity': 'कुल क्षमता',
    'calc.cost': 'अनुमानित स्थापना लागत',
    'calc.note': 'नोट',
    
    // Upload
    'upload.general': 'सामान्य स्थापना',
    'upload.mounting': 'संरचनात्मक माउंटिंग',
    'upload.wiring': 'वायरिंग प्रबंधन',
    'upload.angle': 'पैनल कोण',
    'upload.camera': 'कैमरे से कैप्चर करें',
    'upload.drop': 'अपनी छवि यहाँ छोड़ें',
  },
  ta: {
    'hero.title': 'AI-இயக்கப்படும் சோலார் பேனல் சரிபார்ப்பு',
    'hero.tagline': 'சூரிய நிறுவல்களுக்கான மேம்பட்ட படப் பகுப்பாய்வு',
    'hero.feature1': 'AI பகுப்பாய்வு',
    'hero.feature2': 'உடனடி முடிவுகள்',
    'hero.feature3': 'நிபுணர் பரிந்துரைகள்',
    'upload.title': 'உங்கள் சோலார் பேனல் படத்தை பதிவேற்றவும்',
    'upload.subtitle': 'உடனடி AI-இயக்கப்படும் பகுப்பாய்வு மற்றும் பரிந்துரைகளைப் பெறுங்கள்',
    'upload.dragDrop': 'இங்கே படத்தை இழுத்து விடவும், அல்லது தேர்ந்தெடுக்க கிளிக் செய்யவும்',
    'upload.formats': 'JPG, PNG, WebP ஆதரிக்கப்படுகிறது (அதிகபட்சம் 10MB)',
    'button.analyze': 'நிறுவலை பகுப்பாய்வு செய்யவும்',
    'button.reset': 'புதிய படத்தை பதிவேற்றவும்',
    'button.searchProducts': 'தயாரிப்புகளைத் தேடுங்கள்',
    'button.viewProduct': 'தயாரிப்பைக் காண்க',
    'analysis.title': 'பகுப்பாய்வு முடிவுகள்',
    'message.analyzing': 'உங்கள் சூரிய நிறுவலை பகுப்பாய்வு செய்கிறது...',
    'message.success': 'பகுப்பாய்வு முடிந்தது!',
    'search.title': 'சோலார் தயாரிப்புகளைத் தேடுங்கள்',
    'search.placeholder': 'சோலார் பேனல்கள், இன்வெர்ட்டர்கள், மவுண்டிங் சிஸ்டம்களைத் தேடுங்கள்...',
    'voice.listening': 'கேட்கிறது...',
    'voice.speak': 'இப்போது பேசுங்கள்',
    'howto.title': 'SolarVerify ஐ எவ்வாறு பயன்படுத்துவது',
  },
  te: {
    'hero.title': 'AI-శక్తితో కూడిన సోలార్ ప్యానెల్ ధృవీకరణ',
    'hero.tagline': 'సోలార్ ఇన్‌స్టాలేషన్‌ల కోసం అధునాతన చిత్ర విశ్లేషణ',
    'hero.feature1': 'AI విశ్లేషణ',
    'hero.feature2': 'తక్షణ ఫలితాలు',
    'hero.feature3': 'నిపుణుల సిఫార్సులు',
    'upload.title': 'మీ సోలార్ ప్యానెల్ చిత్రాన్ని అప్‌లోడ్ చేయండి',
    'upload.subtitle': 'తక్షణ AI-శక్తితో కూడిన విశ్లేషణ మరియు సిఫార్సులను పొందండి',
    'button.analyze': 'ఇన్‌స్టాలేషన్‌ను విశ్లేషించండి',
    'button.searchProducts': 'ఉత్పత్తులను వెతకండి',
    'message.analyzing': 'మీ సోలార్ ఇన్‌స్టాలేషన్‌ను విశ్లేషిస్తోంది...',
    'voice.speak': 'ఇప్పుడు మాట్లాడండి',
  },
  bn: {
    'hero.title': 'AI-চালিত সোলার প্যানেল যাচাইকরণ',
    'hero.tagline': 'সৌর ইনস্টলেশনের জন্য উন্নত চিত্র বিশ্লেষণ',
    'hero.feature1': 'AI বিশ্লেষণ',
    'hero.feature2': 'তাৎক্ষণিক ফলাফল',
    'hero.feature3': 'বিশেষজ্ঞ সুপারিশ',
    'upload.title': 'আপনার সোলার প্যানেল ছবি আপলোড করুন',
    'button.analyze': 'ইনস্টলেশন বিশ্লেষণ করুন',
    'button.searchProducts': 'পণ্য খুঁজুন',
    'voice.speak': 'এখন কথা বলুন',
  },
  mr: {
    'hero.title': 'AI-चालित सोलार पॅनेल सत्यापन',
    'hero.tagline': 'सौर स्थापनांसाठी प्रगत प्रतिमा विश्लेषण',
    'hero.feature1': 'AI विश्लेषण',
    'hero.feature2': 'तात्काळ परिणाम',
    'hero.feature3': 'तज्ञ शिफारशी',
    'button.analyze': 'स्थापना विश्लेषण करा',
    'button.searchProducts': 'उत्पादने शोधा',
    'voice.speak': 'आता बोला',
  },
  gu: {
    'hero.title': 'AI-સંચાલિત સોલાર પેનલ ચકાસણી',
    'hero.tagline': 'સોલર ઇન્સ્ટોલેશન માટે અદ્યતન છબી વિશ્લેષણ',
    'hero.feature1': 'AI વિશ્લેષણ',
    'hero.feature2': 'તાત્કાલિક પરિણામો',
    'hero.feature3': 'નિષ્ણાત ભલામણો',
    'button.analyze': 'ઇન્સ્ટોલેશનનું વિશ્લેષણ કરો',
    'button.searchProducts': 'ઉત્પાદનો શોધો',
    'voice.speak': 'હવે બોલો',
  },
  kn: {
    'hero.title': 'AI-ಚಾಲಿತ ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್ ಪರಿಶೀಲನೆ',
    'hero.tagline': 'ಸೋಲಾರ್ ಸ್ಥಾಪನೆಗಳಿಗಾಗಿ ಮುಂದುವರಿದ ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ',
    'hero.feature1': 'AI ವಿಶ್ಲೇಷಣೆ',
    'hero.feature2': 'ತತ್ಕ್ಷಣ ಫಲಿತಾಂಶಗಳು',
    'hero.feature3': 'ತಜ್ಞ ಶಿಫಾರಸುಗಳು',
    'button.analyze': 'ಸ್ಥಾಪನೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ',
    'button.searchProducts': 'ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ',
    'voice.speak': 'ಈಗ ಮಾತನಾಡಿ',
  },
  ml: {
    'hero.title': 'AI-പവർഡ് സോളാർ പാനൽ പരിശോധന',
    'hero.tagline': 'സോളാർ ഇൻസ്റ്റലേഷനുകൾക്കായി വിപുലമായ ചിത്ര വിശകലനം',
    'hero.feature1': 'AI വിശകലനം',
    'hero.feature2': 'തൽസമയ ഫലങ്ങൾ',
    'hero.feature3': 'വിദഗ്ധ ശുപാർശകൾ',
    'button.analyze': 'ഇൻസ്റ്റലേഷൻ വിശകലനം ചെയ്യുക',
    'button.searchProducts': 'ഉൽപ്പന്നങ്ങൾ തിരയുക',
    'voice.speak': 'ഇപ്പോൾ സംസാരിക്കുക',
  },
  pa: {
    'hero.title': 'AI-ਸੰਚਾਲਿਤ ਸੋਲਰ ਪੈਨਲ ਤਸਦੀਕ',
    'hero.tagline': 'ਸੋਲਰ ਸਥਾਪਨਾਵਾਂ ਲਈ ਉੱਨਤ ਚਿੱਤਰ ਵਿਸ਼ਲੇਸ਼ਣ',
    'hero.feature1': 'AI ਵਿਸ਼ਲੇਸ਼ਣ',
    'hero.feature2': 'ਤੁਰੰਤ ਨਤੀਜੇ',
    'hero.feature3': 'ਮਾਹਰ ਸਿਫਾਰਿਸ਼ਾਂ',
    'button.analyze': 'ਸਥਾਪਨਾ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ',
    'button.searchProducts': 'ਉਤਪਾਦ ਖੋਜੋ',
    'voice.speak': 'ਹੁਣ ਬੋਲੋ',
  },
};

export function getTranslation(key: string, lang: Language = 'en'): string {
  return translations[lang]?.[key] || translations.en[key] || key;
}
