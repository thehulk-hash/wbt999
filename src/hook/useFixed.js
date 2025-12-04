import { useState, useEffect } from 'react';

const useScrollFixed = (offset = 0.2) => {
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const shouldBeFixed = scrollTop >= window.innerHeight * offset;
      setIsFixed(shouldBeFixed);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [offset]);

  return isFixed;
};

export default useScrollFixed;
