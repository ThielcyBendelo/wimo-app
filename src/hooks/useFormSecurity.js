import { useState } from 'react';

export default function useFormSecurity() {
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const sanitizeInput = (val) => (typeof val === 'string' ? val.trim() : val);

  const registerAttempt = () => {
    const next = attempts + 1;
    setAttempts(next);
    if (next >= 5) {
      setIsLocked(true);
      setTimeout(() => {
        setIsLocked(false);
        setAttempts(0);
      }, 60000);
    }
  };

  return { attempts, isLocked, sanitizeInput, registerAttempt };
}
