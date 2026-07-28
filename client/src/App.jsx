import { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001', {
  transports: ['websocket']
});

function App() {
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState('Guest');
  const [text, setText] = useState('');

  useEffect(() => {
    socket.on('message', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off('message');
    };
  }, []);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    socket.emit('sendMessage', { username, text });
    setText('');
  };

  const messageCount = useMemo(() => messages.length, [messages]);

  return (
    <div className="app">
      <div className="chat-shell">
        <header>
          <h1>Real-Time Chat</h1>
          <p>Broadcasting messages to everyone connected.</p>
        </header>

        <div className="stats">Users online: 1+ • Messages: {messageCount}</div>

        <form onSubmit={sendMessage} className="composer">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value || 'Guest')}
            placeholder="Your name"
          />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message"
          />
          <button type="submit">Send</button>
        </form>

        <div className="messages">
          {messages.map((message) => (
            <div key={message.id} className="message-card">
              <strong>{message.username}</strong>
              <span>{message.text}</span>
              <small>{new Date(message.createdAt).toLocaleTimeString()}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
