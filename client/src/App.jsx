import React from 'react';
import ChatWindow from './components/ChatWindow';

function App() {
  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="chat-container">
        <ChatWindow />
      </div>
    </div>
  );
}

export default App;

