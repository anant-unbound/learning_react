
import UserProfileImage from '../assets/images.jpg'  
import RobotProfileImage from '../assets/6008363.png'
export function ChatMessage({ message, sender }) {
        return (
          <div
            className={
              sender === "robot" ? "chat-message-robot" : "chat-message-user"
            }
          >
            {sender === "robot" && (
              <img src ={RobotProfileImage} 
              className="chat-message-profile" />
            )}
            <div className="chat-message-text">{message}</div>
            {sender === "user" && (
              <img src={UserProfileImage}className="chat-message-profile" />
            )}
          </div>
        );
      }
