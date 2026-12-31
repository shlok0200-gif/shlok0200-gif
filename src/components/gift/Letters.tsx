import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/** A letter that "writes itself", revealing the message word by word. */
export function TypewriterLetter({
  text,
  speed = 55,
  className = '',
}: {
  text: string;
  speed?: number;
  className?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
    if (!text) return;
    const words = text.split(/(\s+)/);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= words.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  const words = text.split(/(\s+)/);
  const shown = words.slice(0, count).join('');
  const done = count >= words.length;

  return (
    <p className={`whitespace-pre-wrap ${className}`} aria-label={text}>
      {shown}
      {!done && <span className="animate-caret ml-0.5 inline-block h-[1em] w-[2px] bg-current align-middle" />}
    </p>
  );
}

/** Message with a soft motion fade, used in reveal screens. */
export function MessageCard({ text, className = '' }: { text: string; className?: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.7 }}
      className={`whitespace-pre-wrap leading-relaxed ${className}`}
    >
      {text}
    </motion.p>
  );
}
