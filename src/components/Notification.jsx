import { useEvents } from "../context/useEvents";
import { CheckCircleIcon, AlertIcon } from "./Icons";
import "../styles/Notification.css";

function Notification() {
  const { notification } = useEvents();

  if (!notification) {
    return null;
  }

  const getIcon = () => {
    switch(notification.type) {
      case 'success':
        return <CheckCircleIcon size={20} />;
      case 'error':
        return <AlertIcon size={20} />;
      default:
        return null;
    }
  };

  return (
    <div className={`notification notification-${notification.type}`}>
      <span className="notification-icon">{getIcon()}</span>
      <span className="notification-message">{notification.message}</span>
    </div>
  );
}

export default Notification;
