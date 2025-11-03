import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Send, User } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

export interface FeedbackMessage {
  id: string;
  sender: string;
  senderRole: 'mentor' | 'mentee' | 'admin';
  message: string;
  timestamp: Date;
  read: boolean;
}

interface FeedbackWidgetProps {
  title: string;
  description?: string;
  currentUserRole: 'mentor' | 'mentee' | 'admin';
  messages: FeedbackMessage[];
  onSendMessage?: (message: string) => void;
  recipientName?: string;
}

export function FeedbackWidget({ 
  title, 
  description, 
  currentUserRole, 
  messages, 
  onSendMessage,
  recipientName 
}: FeedbackWidgetProps) {
  const [newMessage, setNewMessage] = useState("");
  const { toast } = useToast();

  const handleSend = () => {
    if (!newMessage.trim()) {
      toast({
        title: "Message required",
        description: "Please enter a message before sending.",
        variant: "destructive",
      });
      return;
    }

    if (onSendMessage) {
      onSendMessage(newMessage);
      setNewMessage("");
      toast({
        title: "Message sent",
        description: "Your message has been sent successfully.",
      });
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleBadge = (role: string) => {
    const variants: Record<string, { variant: any; label: string }> = {
      'mentor': { variant: 'default', label: 'Mentor' },
      'mentee': { variant: 'secondary', label: 'Mentee' },
      'admin': { variant: 'outline', label: 'Admin' },
    };
    const config = variants[role] || variants['mentee'];
    return <Badge variant={config.variant as any} className="text-xs">{config.label}</Badge>;
  };

  const sortedMessages = [...messages].sort((a, b) => 
    b.timestamp.getTime() - a.timestamp.getTime()
  );

  return (
    <Card data-testid="feedback-widget">
      <CardHeader>
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          <div className="flex-1 min-w-0">
            <CardTitle>{title}</CardTitle>
            {description && <CardDescription>{description}</CardDescription>}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {recipientName && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="h-4 w-4" />
            <span>Communicating with {recipientName}</span>
          </div>
        )}

        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
          {sortedMessages.length > 0 ? (
            sortedMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 p-3 rounded-lg ${
                  msg.senderRole === currentUserRole
                    ? 'bg-primary/10'
                    : 'bg-muted/50'
                } ${!msg.read ? 'border-l-4 border-primary' : ''}`}
                data-testid={`message-${msg.id}`}
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-xs">{getInitials(msg.sender)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-sm">{msg.sender}</span>
                    {getRoleBadge(msg.senderRole)}
                    <span className="text-xs text-muted-foreground">
                      {format(msg.timestamp, 'MMM d, h:mm a')}
                    </span>
                  </div>
                  <p className="text-sm">{msg.message}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No messages yet</p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Textarea
            placeholder={`Send a message${recipientName ? ` to ${recipientName}` : ''}...`}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            rows={3}
            data-testid="textarea-feedback-message"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <div className="flex justify-end">
            <Button
              onClick={handleSend}
              disabled={!newMessage.trim()}
              data-testid="button-send-feedback"
            >
              <Send className="h-4 w-4 mr-2" />
              Send Message
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
