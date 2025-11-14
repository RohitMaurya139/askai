import React from 'react';

const MessageBubble = ({ message, isUser }) => {
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in`}>
      <div className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'} max-w-[85%]`}>
        {/* Avatar */}
        <div
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
            isUser
              ? 'bg-primary-600 text-white'
              : 'bg-gradient-to-br from-purple-500 to-blue-500 text-white'
          }`}
        >
          {isUser ? '👤' : '🤖'}
        </div>
        
        {/* Message Bubble */}
        <div
          className={`rounded-2xl px-4 py-3 shadow-sm ${
            isUser
              ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-br-none'
              : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;

