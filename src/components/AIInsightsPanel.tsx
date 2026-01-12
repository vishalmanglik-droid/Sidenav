import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Sparkles,
  Send,
  Bot,
  User,
  Loader2,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  MessageCircle,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface AIInsightsPanelProps {
  className?: string;
}

const AIInsightsPanel = ({ className }: AIInsightsPanelProps) => {
  const [activeTab, setActiveTab] = useState("summary");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hi! I can help you with specific questions about your campaigns. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      const responses = [
        "Based on your campaign data, I recommend focusing on SMS channels for better engagement rates.",
        "Your 'Product launch' campaign has 40% engagement - that's above average!",
        "I can analyze your audience segments to suggest better targeting.",
        "Looking at the trends, weekday mornings show the highest open rates.",
      ];
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responses[Math.floor(Math.random() * responses.length)],
      };
      
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const summaryInsights = [
    {
      icon: TrendingUp,
      title: "Top Performer",
      description: "Product launch campaign has 40% engagement rate, outperforming others by 15%.",
      type: "success",
    },
    {
      icon: AlertCircle,
      title: "Attention Needed",
      description: "2 campaigns are still in draft status. Consider scheduling them.",
      type: "warning",
    },
    {
      icon: Lightbulb,
      title: "Recommendation",
      description: "Based on recent trends, SMS campaigns show 2x better reach than RCS.",
      type: "info",
    },
  ];

  return (
    <div className={`border-l border-border bg-card flex flex-col ${className}`}>
      {/* Header with Tabs */}
      <div className="border-b border-border">
        <div className="px-4 pt-3 pb-0">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-6 w-6 rounded-lg bg-ai-brand flex items-center justify-center">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="text-sm font-semibold text-foreground">Helo AI</span>
          </div>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-transparent p-0 h-auto gap-4 w-full justify-start">
              <TabsTrigger
                value="summary"
                className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-2 px-0 text-xs font-medium"
              >
                AI Summary
              </TabsTrigger>
              <TabsTrigger
                value="chat"
                className="bg-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none pb-2 px-0 text-xs font-medium"
              >
                Chat
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {activeTab === "summary" ? (
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <ScrollArea className="flex-1">
              <div className="p-4 space-y-3">
                {summaryInsights.map((insight, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border ${
                      insight.type === "success"
                        ? "bg-semantic-success-bg border-semantic-success-border"
                        : insight.type === "warning"
                        ? "bg-semantic-warning-bg border-semantic-warning-border"
                        : "bg-semantic-info-bg border-semantic-info-border"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <insight.icon
                        className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                          insight.type === "success"
                            ? "text-semantic-success-text"
                            : insight.type === "warning"
                            ? "text-semantic-warning-text"
                            : "text-semantic-info-text"
                        }`}
                      />
                      <div>
                        <p className="text-xs font-semibold text-foreground leading-[18px]">
                          {insight.title}
                        </p>
                        <p className="text-xs text-muted-foreground leading-[18px] mt-0.5">
                          {insight.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            {/* Pinned Start Chatting Button */}
            <div className="p-4 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2 text-xs rounded-lg"
                onClick={() => setActiveTab("chat")}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Start chatting
              </Button>
            </div>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-2 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className={`h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.role === "assistant"
                          ? "bg-ai-brand"
                          : "bg-primary"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <Bot className="h-3 w-3 text-white" />
                      ) : (
                        <User className="h-3 w-3 text-primary-foreground" />
                      )}
                    </div>
                    <div
                      className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-[18px] ${
                        message.role === "assistant"
                          ? "bg-muted text-foreground"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex gap-2">
                    <div className="h-6 w-6 rounded-full bg-ai-brand flex items-center justify-center flex-shrink-0">
                      <Bot className="h-3 w-3 text-white" />
                    </div>
                    <div className="bg-muted rounded-xl px-3 py-2">
                      <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-border">
              <div className="flex items-center gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about your campaigns..."
                  className="flex-1 h-8 text-xs rounded-lg"
                  disabled={isLoading}
                />
                <Button
                  size="icon"
                  className="h-8 w-8 rounded-lg"
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                >
                  <Send className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AIInsightsPanel;
