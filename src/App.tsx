import React from 'react';
import { Chat } from './components/Chat';
import { CodeEditor } from './components/CodeEditor';
import { VibeStatus } from './components/VibeStatus';
import { Analyzer } from './components/Analyzer';
import { Docs } from './components/Docs';
import { Layout, Box, Settings, Github, MessageSquare, Terminal, LogOut, User as UserIcon } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext';
import { ChatProvider } from './context/ChatContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { cn } from './lib/utils';

function AppContent() {
  const { user, logout, loading } = useAuth();
  const { output, isCompiling } = useWorkspace();
  const [currentTab, setCurrentTab] = React.useState<'dashboard' | 'analyzer' | 'docs'>('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen vibe-grid flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Terminal size={48} className="text-accent animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-accent">Initializing_System</span>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen vibe-grid flex flex-col">
      {/* Header */}
      <header className="h-14 border-b border-line glass-panel flex items-center justify-between px-6 z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
              <Terminal size={20} className="text-black" />
            </div>
            <h1 className="font-mono font-bold tracking-tighter text-xl">VIBE_DEBUG</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6 ml-8">
            <button 
              onClick={() => setCurrentTab('dashboard')}
              className={cn(
                "text-xs font-mono uppercase transition-colors pb-1",
                currentTab === 'dashboard' ? "text-accent border-b border-accent" : "text-zinc-500 hover:text-ink"
              )}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setCurrentTab('analyzer')}
              className={cn(
                "text-xs font-mono uppercase transition-colors pb-1",
                currentTab === 'analyzer' ? "text-accent border-b border-accent" : "text-zinc-500 hover:text-ink"
              )}
            >
              Analyzer
            </button>
            <button 
              onClick={() => setCurrentTab('docs')}
              className={cn(
                "text-xs font-mono uppercase transition-colors pb-1",
                currentTab === 'docs' ? "text-accent border-b border-accent" : "text-zinc-500 hover:text-ink"
              )}
            >
              Docs
            </button>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-[10px] font-mono text-ink uppercase tracking-tighter leading-none">{user.displayName}</span>
                <span className="text-[8px] font-mono text-zinc-500 uppercase leading-none">Developer</span>
              </div>
              <img 
                src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
                alt="Avatar" 
                className="w-8 h-8 rounded border border-line"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={logout}
                className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
              <span className="text-[10px] font-mono text-zinc-500 uppercase">Offline</span>
            </div>
          )}
          <button className="p-2 text-zinc-500 hover:text-ink transition-colors">
            <Settings size={18} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden p-6 gap-6">
        {currentTab === 'dashboard' && (
          <>
            {/* Left Sidebar - Stats & Tools */}
            <div className="w-80 flex flex-col gap-6 hidden lg:flex">
              <div className="flex flex-col gap-2">
                <h2 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest ml-1">Vibe Metrics</h2>
                <VibeStatus />
              </div>
              
              <div className="flex-1 glass-panel rounded-lg p-4 flex flex-col gap-4">
                <h2 className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Recent Logs</h2>
                <div className="flex-1 overflow-y-auto space-y-3 font-mono text-[11px]">
                  <div className="text-zinc-500"><span className="text-accent">[05:25:01]</span> System initialized.</div>
                  <div className="text-zinc-500"><span className="text-accent">[05:25:02]</span> Gemini-3.1-Pro connected.</div>
                  <div className="text-zinc-500"><span className="text-accent">[05:25:05]</span> Vibe check: 84% positive.</div>
                  <div className="text-yellow-500/70"><span className="text-yellow-500">[05:25:10]</span> Warning: Flow state fluctuating.</div>
                  <div className="text-zinc-500"><span className="text-accent">[05:25:12]</span> Chat stream established.</div>
                </div>
                <div className="pt-4 border-t border-line">
                  <button className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 border border-line rounded text-[10px] font-mono uppercase tracking-widest transition-colors">
                    Clear Console
                  </button>
                </div>
              </div>
            </div>

            {/* Center - Code Editor */}
            <div className="flex-1 flex flex-col gap-6">
              <div className="flex-1">
                <CodeEditor />
              </div>
              <div className="h-48 glass-panel rounded-lg p-4 font-mono text-xs overflow-hidden flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-zinc-500 uppercase tracking-widest">Compiler Output</span>
                  <span className={cn("text-accent transition-opacity", isCompiling && "opacity-50")}>
                    {isCompiling ? 'Compiling...' : 'Success'}
                  </span>
                </div>
                <div className="flex-1 bg-black/40 rounded p-3 text-zinc-400 overflow-y-auto scrollbar-hide">
                  {output.map((line, i) => (
                    <div key={i} className={cn(
                      line.startsWith('$') ? "text-zinc-500" : 
                      line.includes('Error') ? "text-red-500" : 
                      line.includes('Warning') ? "text-yellow-500" : "text-zinc-300"
                    )}>
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar - Chat */}
            <div className="w-96 flex flex-col">
              <Chat />
            </div>
          </>
        )}

        {currentTab === 'analyzer' && <Analyzer />}
        {currentTab === 'docs' && <Docs />}
      </main>

      {/* Footer */}
      <footer className="h-8 border-t border-line glass-panel flex items-center justify-between px-6 text-[10px] font-mono text-zinc-600">
        <div className="flex items-center gap-4">
          <span>LN 5, COL 12</span>
          <span>SPACES: 2</span>
          <span>UTF-8</span>
        </div>
        <div className="flex items-center gap-4 uppercase">
          <span className="flex items-center gap-1"><Box size={10} /> v1.0.4-alpha</span>
          <span className="flex items-center gap-1"><MessageSquare size={10} /> 2 Active Threads</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <WorkspaceProvider>
          <ChatProvider>
            <AppContent />
          </ChatProvider>
        </WorkspaceProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
