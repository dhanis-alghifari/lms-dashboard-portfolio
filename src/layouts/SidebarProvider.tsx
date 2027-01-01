import { useCallback, useMemo, useState } from 'react';
import { SidebarContext } from './SidebarContext';

interface SidebarProviderProps {
  children: React.ReactNode;
}

export function SidebarProvider({ children }: SidebarProviderProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = useCallback(() => {
    setIsCollapsed((prevState) => !prevState);
  }, []);

  const contextValue = useMemo(
    () => ({ isCollapsed, toggleSidebar }),
    [isCollapsed, toggleSidebar]
  );

  return <SidebarContext.Provider value={contextValue}>{children}</SidebarContext.Provider>;
}
