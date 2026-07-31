
export function ChatInput({ inputText, setInputText, onSendMessage }) {

        return (
          <div className="chat-input-container">
            <input
              placeholder="Send a message to the ChatBot"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSendMessage()}
              className="chat-input"
            />
            <button onClick={onSendMessage} className="send-button">
              Send
            </button>
          </div>
        );
      }

