import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

/**
 * Custom hook for smooth footer navigation transitions
 * Adds a fade-out effect when navigating from footer links
 */
export const useNavigation = () => {
  const navigate = useNavigate();
  const [isNavigating, setIsNavigating] = useState(false);

  const smoothNavigate = (path) => {
    setIsNavigating(true);
    
    // Trigger fade animation
    setTimeout(() => {
      navigate(path);
      setIsNavigating(false);
    }, 300); // Duration should match the fade-out animation
  };

  return { smoothNavigate, isNavigating };
};
