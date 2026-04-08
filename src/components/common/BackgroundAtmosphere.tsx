import React, { useMemo } from 'react';
import { useCreatorStore } from '@/state/useCreatorStore';
import { ATOMO_THEMES } from '@/styles/themes';

export const BackgroundAtmosphere: React.FC = () => {
  const themeId = useCreatorStore((state) => state.themeId);
  
  const theme = useMemo(() => {
    return ATOMO_THEMES.find(t => t.id === themeId) || ATOMO_THEMES[0];
  }, [themeId]);

  return (
    <div 
      className="atmosphere" 
      style={{ 
        background: theme.background,
        '--atmosphere-glow': theme.glow 
      } as React.CSSProperties}
    >
      <div className="particles-overlay" />
    </div>
  );
};
