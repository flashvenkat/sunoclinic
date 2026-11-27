import { useState, useEffect, useRef, useCallback } from 'react';

const ERROR_MESSAGES = {
  'en-IN': {
    'not-allowed':
      'Microphone access was blocked. Please allow microphone permission in your browser address bar, or type your answer below.',
    'service-not-allowed':
      'Your browser speech service is currently unavailable. You can type your answer in the box below.',
    'no-speech':
      'We did not hear anything. Tap the microphone and speak a little closer, or type your answer below.',
    'audio-capture':
      'No microphone was found on this device. Please connect one or type your answer below.',
    network:
      'Could not reach the browser speech service due to a network issue. Check your connection or type your answer.',
    'language-not-supported':
      'This browser does not support voice recognition for the selected language. Please type your answer or switch languages.',
    aborted: 'Voice listening was stopped.',
    default: 'Something went wrong with voice recognition. Please try again or type your answer below.',
  },
  'te-IN': {
    'not-allowed':
      'మైక్రోఫోన్ అనుమతి నిలిపివేయబడింది. దయచేసి బ్రౌజర్ సెట్టింగ్‌లలో అనుమతి ఇవ్వండి లేదా క్రింద టైప్ చేయండి.',
    'service-not-allowed':
      'ఈ బ్రౌజర్‌లో వాయిస్ సేవ అందుబాటులో లేదు. మీరు క్రింద టైప్ చేసి సమాధానం ఇవ్వవచ్చు.',
    'no-speech':
      'మాటలు వినిపించలేదు. మైక్రోఫోన్ నొక్కి కొంచెం దగ్గరగా మాట్లాడండి, లేదా క్రింద టైప్ చేయండి.',
    'audio-capture':
      'ఈ పరికరంలో మైక్రోఫోన్ కనెక్ట్ కాలేదు. దయచేసి టైప్ చేసి సమాధానం ఇవ్వండి.',
    network:
      'నెట్‌వర్క్ సమస్య వల్ల వాయిస్ సేవకు కనెక్ట్ కాలేకపోయాము. ఇంటర్నెట్ తనిఖీ చేయండి లేదా టైప్ చేయండి.',
    'language-not-supported':
      'ఈ బ్రౌజర్ ఎంచుకున్న భాషకు వాయిస్ గుర్తింపును అందించడం లేదు. దయచేసి టైప్ చేయండి లేదా English కు మారండి.',
    aborted: 'వాయిస్ వినడం ఆపివేయబడింది.',
    default: 'వాయిస్ గుర్తింపులో సమస్య వచ్చింది. దయచేసి మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.',
  },
};

export function useSpeechRecognition({ language = 'en-IN', onFinalResult }) {
  const SpeechRecognitionAPI =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const isSupported = Boolean(SpeechRecognitionAPI);

  const [permissionStatus, setPermissionStatus] = useState(
    isSupported ? 'unknown' : 'unsupported'
  );
  const [listeningStatus, setListeningStatus] = useState('idle');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [lastFinalTranscript, setLastFinalTranscript] = useState('');
  const [error, setError] = useState(null);

  const recognitionRef = useRef(null);
  const onFinalResultRef = useRef(onFinalResult);
  const userStoppedRef = useRef(false);

  useEffect(() => {
    onFinalResultRef.current = onFinalResult;
  }, [onFinalResult]);

  useEffect(() => {
    if (!isSupported) {
      setPermissionStatus('unsupported');
      return;
    }

    let permResult = null;
    let cancelled = false;

    async function checkPermission() {
      if (!navigator.permissions || !navigator.permissions.query) {
        return;
      }
      try {
        permResult = await navigator.permissions.query({ name: 'microphone' });
        if (!cancelled) {
          setPermissionStatus(permResult.state);
          permResult.onchange = () => {
            if (!cancelled) {
              setPermissionStatus(permResult.state);
            }
          };
        }
      } catch {
        // Permissions API for microphone is not supported in all browsers
      }
    }

    checkPermission();
    return () => {
      cancelled = true;
      if (permResult) {
        permResult.onchange = null;
      }
    };
  }, [isSupported]);

  const stopListening = useCallback(() => {
    userStoppedRef.current = true;
    if (recognitionRef.current) {
      setListeningStatus('processing');
      try {
        recognitionRef.current.stop();
      } catch {
        setListeningStatus('idle');
      }
    } else {
      setListeningStatus('idle');
    }
    setInterimTranscript('');
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
        recognitionRef.current = null;
      }
    };
  }, [language]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const resetTranscripts = useCallback(() => {
    setInterimTranscript('');
    setLastFinalTranscript('');
    setError(null);
  }, []);

  const startListening = useCallback(() => {
    if (!SpeechRecognitionAPI) {
      setError({
        code: 'unsupported',
        message: ERROR_MESSAGES[language]?.default || ERROR_MESSAGES['en-IN'].default,
      });
      return;
    }

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore
      }
    }

    userStoppedRef.current = false;
    setError(null);
    setInterimTranscript('');
    setListeningStatus('starting');

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.lang = language;
      recognition.interimResults = true;
      recognition.continuous = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListeningStatus('listening');
        setPermissionStatus((prev) =>
          prev === 'unknown' || prev === 'prompt' ? 'granted' : prev
        );
      };

      recognition.onresult = (event) => {
        let interim = '';
        let finalChunk = '';

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          const transcript = result[0]?.transcript || '';
          if (result.isFinal) {
            finalChunk += transcript + ' ';
          } else {
            interim += transcript;
          }
        }

        setInterimTranscript(interim.trim());

        const cleanedFinal = finalChunk.trim();
        if (cleanedFinal) {
          setLastFinalTranscript(cleanedFinal);
          if (onFinalResultRef.current) {
            onFinalResultRef.current(cleanedFinal);
          }
        }
      };

      recognition.onerror = (event) => {
        const code = event.error || 'default';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setPermissionStatus('denied');
        }
        if (code === 'aborted' && userStoppedRef.current) {
          setListeningStatus('idle');
          return;
        }

        const langMessages = ERROR_MESSAGES[language] || ERROR_MESSAGES['en-IN'];
        setError({
          code,
          message: langMessages[code] || langMessages.default,
        });
        setListeningStatus('idle');
        setInterimTranscript('');
      };

      recognition.onend = () => {
        setListeningStatus('idle');
        setInterimTranscript('');
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setListeningStatus('idle');
      setError({
        code: 'start-failed',
        message: (ERROR_MESSAGES[language] || ERROR_MESSAGES['en-IN']).default,
      });
    }
  }, [SpeechRecognitionAPI, language]);

  return {
    isSupported,
    permissionStatus,
    listeningStatus,
    isListening: listeningStatus === 'listening' || listeningStatus === 'starting',
    interimTranscript,
    lastFinalTranscript,
    error,
    startListening,
    stopListening,
    clearError,
    resetTranscripts,
  };
}
