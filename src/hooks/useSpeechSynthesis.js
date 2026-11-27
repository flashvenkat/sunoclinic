import { useState, useEffect, useCallback } from 'react';

export function useSpeechSynthesis() {
  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState([]);
  const [ttsNotice, setTtsNotice] = useState(null);

  useEffect(() => {
    if (!isSupported) return;

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, [isSupported]);

  const stop = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, [isSupported]);

  const speak = useCallback(
    (text, language = 'en-IN') => {
      if (!isSupported || !text) return;
      setTtsNotice(null);
      window.speechSynthesis.cancel();

      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = 0.95;

      const langPrefix = language.split('-')[0].toLowerCase();
      const exactVoice = voices.find(
        (v) => v.lang.toLowerCase() === language.toLowerCase()
      );
      const prefixVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith(langPrefix)
      );

      if (exactVoice || prefixVoice) {
        utterance.voice = exactVoice || prefixVoice;
      } else if (language === 'te-IN' && voices.length > 0) {
        setTtsNotice(
          'Telugu speech playback voice is not installed on this device; browser default voice may be used.'
        );
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [isSupported, voices]
  );

  return {
    isSupported,
    isSpeaking,
    ttsNotice,
    speak,
    stop,
  };
}
