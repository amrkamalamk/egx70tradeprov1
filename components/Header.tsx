
import React, { useState, useEffect } from 'react';
import { Download, BarChart3 } from 'lucide-react';

const Header: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [usageCount, setUsageCount] = useState(0);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    
    const updateUsage = (e: CustomEvent) => setUsageCount(e.detail);
    window.addEventListener('quota-update', updateUsage as EventListener);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('quota-update', updateUsage as EventListener);
    }
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setIsInstallable(false);
    }
  };

  return (
    <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-blue-600 to-blue-400 p-2 rounded-lg shadow-lg shadow-blue-900/20">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            EGX70 <span className="font-light">Tr@dePro</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
           {usageCount > 0 && (
             <div className="hidden md:flex items-center gap-1.5 text-xs font-mono text-slate-500 bg-slate-800/50 px-2 py-1 rounded border border-slate-700/50">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                AI Calls: {usageCount}
             </div>
           )}
           
           {isInstallable && (
            <button 
              onClick={handleInstall}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-blue-600/20"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Install App</span>
            </button>
           )}
        </div>
      </div>
    </header>
  );
};

export default Header;
