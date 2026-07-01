import { AppLayout } from "@/components/layout/AppLayout";
import { conversations, currentUser, users } from "@/data/mockData";
import { Search, Phone, Video, Info, Send, Image as ImageIcon, Smile, Mic } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export default function Messages() {
  const [activeConvId, setActiveConvId] = useState(conversations[0].id);
  
  const activeConv = conversations.find(c => c.id === activeConvId)!;
  const activeUser = users.find(u => u.id === activeConv.userId)!;

  return (
    <AppLayout>
      <div className="flex h-[calc(100vh-4rem)] md:h-screen border-x border-border/40">
        {/* Sidebar */}
        <div className="w-full md:w-80 border-r border-border/40 flex flex-col bg-background/50 backdrop-blur-xl shrink-0">
          <div className="p-4 border-b border-border/40">
            <h2 className="font-display text-2xl font-bold mb-4">Messages</h2>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search messages" className="pl-9 bg-white/5 border-white/10 rounded-xl" />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {conversations.map(conv => {
              const u = users.find(u => u.id === conv.userId)!;
              return (
                <div 
                  key={conv.id}
                  onClick={() => setActiveConvId(conv.id)}
                  className={`p-4 flex items-center gap-3 cursor-pointer transition-colors ${activeConvId === conv.id ? 'bg-primary/10 border-l-2 border-primary' : 'hover:bg-white/5 border-l-2 border-transparent'}`}
                >
                  <img src={u.avatar} alt={u.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <span className="font-semibold truncate">{u.name}</span>
                      <span className="text-xs text-muted-foreground shrink-0">2h</span>
                    </div>
                    <p className={`text-sm truncate ${conv.unread ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                      {conv.lastMessage}
                    </p>
                  </div>
                  {conv.unread && <div className="w-2 h-2 rounded-full bg-primary shrink-0"></div>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Chat Area */}
        <div className="hidden md:flex flex-1 flex-col bg-card/30">
          {/* Chat Header */}
          <div className="h-16 border-b border-border/40 flex items-center justify-between px-6 bg-background/50 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <img src={activeUser.avatar} alt={activeUser.name} className="w-10 h-10 rounded-full" />
              <div>
                <h3 className="font-semibold">{activeUser.name}</h3>
                <p className="text-xs text-muted-foreground">Active now</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground">
              <Phone className="w-5 h-5 cursor-pointer hover:text-foreground" />
              <Video className="w-5 h-5 cursor-pointer hover:text-foreground" />
              <Info className="w-5 h-5 cursor-pointer hover:text-foreground" />
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col">
            {activeConv.messages.map((msg, i) => {
              const isMe = msg.senderId === currentUser.id;
              return (
                <div key={msg.id} className={`flex gap-3 max-w-[70%] ${isMe ? 'self-end flex-row-reverse' : ''}`}>
                  {!isMe && <img src={activeUser.avatar} className="w-8 h-8 rounded-full self-end" alt="" />}
                  <div className={`p-3 rounded-2xl ${isMe ? 'bg-primary text-primary-foreground rounded-br-sm' : 'bg-muted rounded-bl-sm'}`}>
                    {msg.text}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-background border-t border-border/40">
            <div className="flex items-center gap-2 bg-muted/50 rounded-full p-2 border border-border/50">
              <button className="p-2 text-muted-foreground hover:text-foreground transition"><Smile className="w-5 h-5" /></button>
              <button className="p-2 text-muted-foreground hover:text-foreground transition"><ImageIcon className="w-5 h-5" /></button>
              <input 
                type="text" 
                placeholder="Message..." 
                className="flex-1 bg-transparent border-none focus:outline-none px-2 text-sm"
              />
              <button className="p-2 text-muted-foreground hover:text-foreground transition"><Mic className="w-5 h-5" /></button>
              <button className="p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition"><Send className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
