import { useState } from "react";
import { Search, Send, Paperclip, MoreHorizontal } from "lucide-react";

const conversations = [
  { id: 1, name: "John Smith", lastMessage: "Hey, the new product is ready for review", time: "2 min", unread: 3, online: true, avatar: "JS" },
  { id: 2, name: "Sarah Johnson", lastMessage: "Can you check the latest order?", time: "15 min", unread: 1, online: true, avatar: "SJ" },
  { id: 3, name: "Mike Wilson", lastMessage: "Meeting at 3 PM today", time: "1 hr", unread: 0, online: false, avatar: "MW" },
  { id: 4, name: "Emily Davis", lastMessage: "I've updated the design files", time: "2 hrs", unread: 0, online: true, avatar: "ED" },
  { id: 5, name: "Alex Brown", lastMessage: "Thanks for the quick response!", time: "5 hrs", unread: 0, online: false, avatar: "AB" },
  { id: 6, name: "Lisa Chen", lastMessage: "The report is attached", time: "1 day", unread: 2, online: false, avatar: "LC" },
];

const messages = [
  { id: 1, sender: "John Smith", content: "Hey, the new MacBook Pro listing is ready. Can you review it before we publish?", time: "10:30 AM", isMine: false },
  { id: 2, sender: "Me", content: "Sure, let me take a look. Is it the 16-inch model?", time: "10:32 AM", isMine: true },
  { id: 3, sender: "John Smith", content: "Yes, the M3 Max version. I've added all specs and images.", time: "10:33 AM", isMine: false },
  { id: 4, sender: "Me", content: "Looks great! The pricing is competitive. Let's publish it today.", time: "10:35 AM", isMine: true },
  { id: 5, sender: "John Smith", content: "Perfect! I'll set it live in 30 minutes after final checks.", time: "10:36 AM", isMine: false },
  { id: 6, sender: "John Smith", content: "Also, should we run a promotional campaign for the launch?", time: "10:38 AM", isMine: false },
];

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(conversations[0]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Messages</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Chat with your team and customers</p>
      </div>

      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden h-[600px] flex">
        {/* Sidebar */}
        <div className="w-80 border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col">
          <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search messages..." className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((chat) => (
              <div key={chat.id} onClick={() => setSelectedChat(chat)}
                className={`flex items-center space-x-3 p-4 cursor-pointer transition-colors ${selectedChat.id === chat.id ? "bg-blue-50 dark:bg-slate-800" : "hover:bg-slate-50 dark:hover:bg-slate-800/50"}`}>
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">{chat.avatar}</div>
                  {chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">{chat.name}</p>
                    <span className="text-xs text-slate-500 dark:text-slate-400">{chat.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{chat.lastMessage}</p>
                    {chat.unread > 0 && <span className="w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center">{chat.unread}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">{selectedChat.avatar}</div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">{selectedChat.name}</p>
                <p className="text-xs text-emerald-500">{selectedChat.online ? "Online" : "Offline"}</p>
              </div>
            </div>
            <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal className="w-5 h-5 text-slate-400" /></button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isMine ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[70%] px-4 py-2 rounded-2xl ${msg.isMine ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white"}`}>
                  <p className="text-sm">{msg.content}</p>
                  <p className={`text-xs mt-1 ${msg.isMine ? "text-blue-100" : "text-slate-500 dark:text-slate-400"}`}>{msg.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
            <div className="flex items-center space-x-3">
              <button className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"><Paperclip className="w-5 h-5" /></button>
              <input type="text" placeholder="Type a message..." className="flex-1 py-2 px-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm text-slate-800 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <button className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transition-all"><Send className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
