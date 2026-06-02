import { createContext, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export const CapturedContext = createContext();

export const CapturedProvider = ({ children }) => {
  const [captured, setCaptured] = useLocalStorage('pokemon-captured', []);

  const addCaptured = useCallback((id, name) => {
    setCaptured((prev) => {
      const exists = prev.some((item) => item.id === id);
      if (!exists) {
        return [...prev, { id, name }];
      }
      return prev;
    });
  }, [setCaptured]);

  const removeCaptured = useCallback((id) => {
    setCaptured((prev) => prev.filter((item) => item.id !== id));
  }, [setCaptured]);

  const isCaptured = useCallback((id) => {
    return captured.some((item) => item.id === id);
  }, [captured]);

  const toggleCaptured = useCallback((id, name) => {
    if (isCaptured(id)) {
      removeCaptured(id);
    } else {
      addCaptured(id, name);
    }
  }, [isCaptured, addCaptured, removeCaptured]);

  return (
    <CapturedContext.Provider
      value={{
        captured,
        addCaptured,
        removeCaptured,
        isCaptured,
        toggleCaptured,
      }}
    >
      {children}
    </CapturedContext.Provider>
  );
};
