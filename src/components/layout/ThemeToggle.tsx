import React from 'react';
import { useTheme } from '../../hooks/useTheme'; // adjust path
import { Button } from '@/components/ui/button';
const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      onClick={toggleTheme}
      variant="outline"
      size="sm"
    >
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </Button>
  );
};

export default ThemeToggle;