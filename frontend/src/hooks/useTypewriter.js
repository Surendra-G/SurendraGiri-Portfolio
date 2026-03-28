import { useState, useEffect, useRef } from 'react';

export function useTypewriter(
  words = [],
  typingSpeed = 80,
  deletingSpeed = 45,
  pauseTime = 2200
) {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const wordIdx = useRef(0);

  useEffect(() => {
    if (!words.length) return;
    const current = words[wordIdx.current % words.length];

    const tick = () => {
      if (!isDeleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setIsDeleting(false);
          wordIdx.current += 1;
        }
      }
    };

    const timer = setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, words, typingSpeed, deletingSpeed, pauseTime]);

  return text;
}
