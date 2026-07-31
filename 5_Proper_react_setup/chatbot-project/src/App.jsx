import { useState, useEffect, useRef} from 'react'
import './App.css'
import {Chatbot} from 'supersimpledev'     
import { ChatInput } from './components/ChatInput'  
import { ChatMessage } from './components/ChatMessage'    
 function App() {
        const [inputText, setInputText] = useState("");
        const [chatMessages, setChatMessages] = useState([
          {
            message: "Hello! How can I help you?",
            sender: "robot",
            id: "id1",
          },
        ]);

        const chatContainerRef = useRef(null);
        useEffect(() => {
          const container = chatContainerRef.current;
          if (container) {
            container.scrollTop = container.scrollHeight;
          }
        }, [chatMessages]);

        async function sendMessage() {
          if (!inputText.trim()) return;

          const newChatMessages = [
            ...chatMessages,
            {
              message: inputText,
              sender: "user",
              id: crypto.randomUUID(),
            },
          ];

          setChatMessages(newChatMessages);
          setInputText("");

          const response = await Chatbot.getResponseAsync(inputText);

          setChatMessages([
            ...newChatMessages,
            {
              message: response,
              sender: "robot",
              id: crypto.randomUUID(),
            },
          ]);
        }

        return (
          <div className="app-container">
            <div className="chat-message-container" ref={chatContainerRef}>
              {chatMessages.map((chat) => (
                <ChatMessage
                  message={chat.message}
                  sender={chat.sender}
                  key={chat.id}
                />
              ))}
            </div>
            <ChatInput
              inputText={inputText}
              setInputText={setInputText}
              onSendMessage={sendMessage}
            />
          </div>
        );
      }



export default App
