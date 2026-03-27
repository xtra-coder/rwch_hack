import React, { useRef, useEffect } from 'react';
import { Send, Terminal, Cpu, Sparkles, AlertCircle, LogIn } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { getGeminiResponse } from '../lib/gemini';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, addDoc, query, where, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';

const WEBHOOK_URL = '/api/webhook';
const SESSION_ID = `session_${Math.random().toString(36).substring(2, 11)}`;

export const Chat = () => {
  const { user, login, loading: authLoading } = useAuth();
  const { messages, setMessages, input, setInput, isLoading, setIsLoading } = useChat();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) {
      setMessages([{ role: 'model', content: "VibeDebug guest mode active. I can help you debug, but your history won't be saved. [Log in] to persist your flow." }]);
      return;
    }

    const q = query(
      collection(db, 'chats'),
      where('uid', '==', user.uid),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => doc.data() as any);
      if (msgs.length === 0) {
        setMessages([{ role: 'model', content: `Welcome back, ${user.displayName}. What's the current bottleneck?` }]);
      } else {
        setMessages(msgs);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'chats');
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendToWebhook = async (message: string) => {
    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId: SESSION_ID,
          chatinput: message,
          userEmail: user?.email || 'guest',
          timestamp: new Date().toISOString()
        }),
      });
    } catch (error) {
      console.error('Webhook error:', error);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setIsLoading(true);

    // Send to webhook as requested
    sendToWebhook(userMessage);

    // If guest, add message locally immediately
    if (!user) {
      setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    }

    try {
      if (user) {
        // Save user message to Firestore
        await addDoc(collection(db, 'chats'), {
          uid: user.uid,
          role: 'user',
          content: userMessage,
          timestamp: serverTimestamp()
        });
      }

      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));
      
      const response = await getGeminiResponse(userMessage, history);
      
      if (user) {
        // Save model response to Firestore
        await addDoc(collection(db, 'chats'), {
          uid: user.uid,
          role: 'model',
          content: response || "No response received.",
          timestamp: serverTimestamp()
        });
      } else {
        // Update local state for guest
        setMessages(prev => [...prev, { role: 'model', content: response || "No response received." }]);
      }
    } catch (error) {
      if (user) {
        handleFirestoreError(error, OperationType.WRITE, 'chats');
      } else {
        console.error(error);
        setMessages(prev => [...prev, { role: 'model', content: "Error: Failed to connect to the vibe stream." }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full glass-panel rounded-lg overflow-hidden border-line">
      <div className="p-4 border-b border-line flex items-center justify-between bg-black/40">
        <div className="flex items-center gap-2">
          <Terminal size={18} className="text-accent" />
          <span className="text-xs font-mono uppercase tracking-widest text-accent">AI_DEBUG_STREAM</span>
        </div>
        <div className="flex items-center gap-3">
          {!user && !authLoading && (
            <button 
              onClick={login}
              className="text-[10px] font-mono text-accent hover:underline uppercase tracking-tighter"
            >
              Login to save
            </button>
          )}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-[10px] font-mono text-zinc-500 uppercase">{user ? 'Syncing' : 'Guest'}</span>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide"
      >
        {messages.map((m, i) => (
          <div 
            key={i} 
            className={cn(
              "flex flex-col gap-2 max-w-[90%]",
              m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
            )}
          >
            <div className={cn(
              "p-3 rounded-lg text-sm leading-relaxed",
              m.role === 'user' 
                ? "bg-accent/10 border border-accent/30 text-ink" 
                : "bg-zinc-900/50 border border-line text-zinc-300"
            )}>
              <ReactMarkdown 
                components={{
                  code: ({ node, ...props }) => (
                    <code className="bg-black/50 px-1 rounded font-mono text-accent" {...props} />
                  ),
                  pre: ({ node, ...props }) => (
                    <pre className="bg-black/80 p-3 rounded-md my-2 overflow-x-auto border border-line font-mono text-xs" {...props} />
                  )
                }}
              >
                {m.content}
              </ReactMarkdown>
            </div>
            <span className="text-[10px] font-mono text-zinc-600 uppercase">
              {m.role === 'user' ? 'Developer' : 'VibeDebug'}
            </span>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-zinc-500 font-mono text-xs">
            <Sparkles size={14} className="animate-spin" />
            <span>Analyzing vibe...</span>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-line bg-black/20">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Describe the bug or share a code snippet..."
            className="w-full bg-black/40 border border-line rounded-md p-3 pr-12 text-sm font-mono focus:outline-none focus:border-accent transition-colors resize-none h-20"
          />
          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className={cn(
                "p-2 rounded-md transition-all flex items-center gap-1",
                isLoading 
                  ? "bg-accent text-black shadow-[0_0_15px_rgba(217,119,87,0.5)]" 
                  : "text-zinc-500 hover:text-accent hover:bg-accent/5"
              )}
              title="Ask Me"
            >
              <Send size={18} className={cn(isLoading && "animate-bounce")} />
              <span className="text-[10px] font-mono uppercase hidden sm:inline">
                {isLoading ? 'Processing...' : 'Ask Me'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
