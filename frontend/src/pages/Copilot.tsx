import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, Send, Bot, Copy, 
  Check, Trash2
} from 'lucide-react';
import { getApiUrl } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const PROMPT_SUGGESTIONS = [
  'How do I explain distributed caching in an interview?',
  'Give me a 30-day preparation sprint for System Design',
  'What are the highest-paying skills in backend engineering?',
  'How do I tailor my resume bullet points for FAANG?'
];

export const Copilot: React.FC = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello ${user?.full_name?.split(' ')[0] || 'there'}! I am **CareerPilot AI**, your strategic career copilot.\n\nI have context on your target roles, ATS benchmarks, and active learning roadmaps. How can I accelerate your placement journey today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isStreaming]);

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim() || isStreaming) return;

    const userMessage: Message = {
      id: Math.random().toString(),
      role: 'user',
      content: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsStreaming(true);

    const assistantMsgId = Math.random().toString();
    const assistantPlaceholder: Message = {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...newMessages, assistantPlaceholder]);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(getApiUrl('/chat/query'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content }))
        })
      });

      if (!response.ok) {
        throw new Error('Chat failed');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error('Stream reader failed');

      let accumulatedContent = '';
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const cleanLine = line.trim();
          if (cleanLine.startsWith('data: ')) {
            try {
              const data = JSON.parse(cleanLine.replace('data: ', ''));
              if (data.chunk) {
                accumulatedContent += data.chunk;
                setMessages(prev => 
                  prev.map(m => m.id === assistantMsgId ? { ...m, content: accumulatedContent } : m)
                );
              }
            } catch (err) {
              console.error('Failed to parse SSE line', err);
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => 
        prev.map(m => m.id === assistantMsgId ? { 
          ...m, 
          content: 'Sorry, I encountered an issue connecting to the CareerPilot reasoning engine. Please try again.' 
        } : m)
      );
    } finally {
      setIsStreaming(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClear = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: `Conversation reset. How can I help you strategize next?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-[#000000] text-white">
      
      {/* Header */}
      <div className="h-14 px-4 sm:px-8 border-b border-white/[0.08] flex items-center justify-between bg-[#050505] flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-vercel-sm bg-gradient-to-tr from-[#0070F3] to-[#7928CA] flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white tracking-tight">CareerPilot Copilot</span>
              <Badge variant="ai">STRATEGIST</Badge>
            </div>
            <span className="text-[10px] text-[#666666] font-mono block">Context-Aware Career Orchestrator</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            leftIcon={<Trash2 className="w-3.5 h-3.5" />}
          >
            Clear
          </Button>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 max-w-4xl w-full mx-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-7 h-7 rounded-vercel-sm bg-white/[0.08] border border-white/[0.12] flex items-center justify-center flex-shrink-0 mt-0.5 text-white">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div className={`space-y-1.5 max-w-[85%] sm:max-w-[75%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`p-4 rounded-vercel text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-white text-black font-medium ml-auto shadow-sm'
                    : 'bg-[#0a0a0a] border border-white/[0.08] text-[#ededed] shadow-subtle'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                {msg.role === 'assistant' && isStreaming && msg.content === '' && (
                  <span className="streaming-cursor font-mono text-xs text-[#0070F3]">Thinking</span>
                )}
              </div>

              <div className={`flex items-center gap-2 px-1 text-[10px] font-mono text-[#666666] ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <span>{msg.timestamp}</span>
                {msg.role === 'assistant' && msg.content && (
                  <button
                    onClick={() => handleCopy(msg.id, msg.content)}
                    className="hover:text-white transition-colors"
                    title="Copy message"
                  >
                    {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  </button>
                )}
              </div>
            </div>

            {msg.role === 'user' && (
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#0070F3] to-[#7928CA] flex items-center justify-center flex-shrink-0 mt-0.5 text-white text-[11px] font-bold">
                {user?.full_name?.charAt(0).toUpperCase() || 'U'}
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Pills */}
      {messages.length <= 2 && (
        <div className="max-w-4xl w-full mx-auto px-4 pb-2 flex flex-wrap gap-2">
          {PROMPT_SUGGESTIONS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="text-xs px-3 py-1.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] text-[#a1a1a1] hover:text-white transition-all text-left"
            >
              {prompt} &rarr;
            </button>
          ))}
        </div>
      )}

      {/* Input Composer */}
      <div className="p-4 sm:p-6 border-t border-white/[0.08] bg-[#050505] flex-shrink-0">
        <div className="max-w-4xl mx-auto relative flex items-center">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask Copilot anything about resume optimization, interview prep, or career strategy..."
            className="w-full py-3 pl-4 pr-12 text-xs bg-[#0a0a0a] text-white placeholder-[#555555] rounded-vercel border border-white/[0.1] focus:outline-none focus:border-white/30 resize-none max-h-32"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isStreaming}
            className="absolute right-2.5 p-2 rounded-vercel-sm bg-white text-black hover:bg-[#eaeaea] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            title="Send Message"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="text-center mt-2">
          <span className="text-[10px] font-mono text-[#555555]">
            CareerPilot AI may generate suggestions; verify interview advice with role context.
          </span>
        </div>
      </div>

    </div>
  );
};

export default Copilot;
