import { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Volume2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useLanguage } from "@/hooks/useLanguage";

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

// Language to speech recognition code mapping
const languageToSpeechCode: Record<string, string> = {
  'en': 'en-IN',
  'hi': 'hi-IN',
  'ta': 'ta-IN',
  'te': 'te-IN',
  'bn': 'bn-IN',
  'mr': 'mr-IN',
  'gu': 'gu-IN',
  'kn': 'kn-IN',
  'ml': 'ml-IN',
  'pa': 'pa-IN',
};

export const VoiceAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<any>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    // Initialize speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = languageToSpeechCode[language] || 'en-IN';

      recognitionRef.current.onresult = async (event: any) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        setIsListening(false);
        await processVoiceInput(text);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        toast.error("Voice recognition failed. Please try again.");
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [language]); // Re-initialize when language changes

  const startListening = () => {
    if (recognitionRef.current) {
      try {
        setTranscript("");
        recognitionRef.current.start();
        setIsListening(true);
        toast.info("Listening... Speak your question");
      } catch (error) {
        console.error('Error starting recognition:', error);
        toast.error("Failed to start voice recognition");
      }
    } else {
      toast.error("Voice recognition not supported in this browser");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const processVoiceInput = async (text: string) => {
    setIsProcessing(true);
    try {
      // Build message with language context
      let userMessage = text;
      if (language !== 'en') {
        userMessage = `[Please respond in ${languageToSpeechCode[language]}]: ${userMessage}`;
      }
      
      const { data, error } = await supabase.functions.invoke('solar-support-chat', {
        body: { 
          messages: [
            { role: 'user', content: userMessage }
          ]
        }
      });

      if (error) throw error;

      if (data.error) {
        toast.error(data.error);
        return;
      }

      const response = data.response || data.message || "I'm here to help with solar questions!";
      
      // Speak the response
      speakText(response);
      
      toast.success("Response received!");
    } catch (error: any) {
      console.error('Voice processing error:', error);
      toast.error("Failed to process voice input");
    } finally {
      setIsProcessing(false);
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = languageToSpeechCode[language] || 'en-IN';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => {
        setIsSpeaking(false);
        setTranscript("");
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setTranscript("");
        toast.error("Failed to speak response");
      };
      
      window.speechSynthesis.speak(utterance);
    } else {
      toast.error("Text-to-speech not supported");
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {(transcript || isProcessing || isSpeaking) && (
        <Card className="p-4 max-w-sm bg-background/95 backdrop-blur-sm animate-fade-in">
          <div className="space-y-2">
            {transcript && (
              <div className="text-sm">
                <span className="font-semibold text-primary">You said:</span>
                <p className="text-muted-foreground mt-1">{transcript}</p>
              </div>
            )}
            {isProcessing && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{t('voice.processing')}</span>
              </div>
            )}
            {isSpeaking && (
              <div className="flex items-center gap-2 text-sm text-primary">
                <Volume2 className="h-4 w-4 animate-pulse" />
                <span>Speaking response...</span>
              </div>
            )}
          </div>
        </Card>
      )}

      <div className="flex gap-2">
        {isSpeaking && (
          <Button
            onClick={stopSpeaking}
            variant="destructive"
            size="lg"
            className="rounded-full shadow-lg animate-fade-in"
          >
            <Volume2 className="h-5 w-5" />
          </Button>
        )}
        
        <Button
          onClick={isListening ? stopListening : startListening}
          disabled={isProcessing || isSpeaking}
          size="lg"
          className={`rounded-full shadow-lg transition-all duration-300 ${
            isListening 
              ? 'bg-destructive hover:bg-destructive/90 animate-pulse shadow-[0_0_30px_rgba(255,0,0,0.5)]' 
              : 'bg-gradient-to-r from-primary to-primary-dark shadow-[0_0_30px_rgba(0,255,255,0.5)] hover:shadow-[0_0_40px_rgba(0,255,255,0.7)]'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="h-5 w-5 mr-2" />
              {t('voice.stop')}
            </>
          ) : (
            <>
              <Mic className="h-5 w-5 mr-2" />
              {t('voice.speak')}
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
