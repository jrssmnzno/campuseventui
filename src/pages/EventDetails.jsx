import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/useEvents";
import { XIcon, CheckIcon, CircleIcon, WifiIcon, ArrowLeftIcon } from "../components/Icons";
import "../Events.css";

function EventDetails() {

  const { id } = useParams();
  const navigate = useNavigate();
  const { events, apiData, toggleEventStatus } = useEvents();

  // Search in both local events and API data
  const allEvents = [...events, ...apiData];
  const event = allEvents.find(e => e.id === parseInt(id));

  if (!event) {
    return (
      <div className="event-details-container">
        <div className="event-not-found">
          <h2>
            <XIcon size={32} style={{ display: 'inline-block', marginRight: '8px' }} />
            Event Not Found
          </h2>
          <p>The event you're looking for doesn't exist.</p>
          <button 
            onClick={() => navigate("/events")}
            className="back-btn"
          >
            <ArrowLeftIcon size={18} style={{ display: 'inline-block', marginRight: '6px' }} />
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="event-details-container">
      
      <div className="event-details-header">
        <div className="event-id">
          Event ID: <span>#{event.id}</span>
        </div>
        <h1>{event.name}</h1>
        <div className={`status-badge ${event.status}`}>
          {event.status === "active" ? (
            <>
              <CheckIcon size={16} style={{ display: 'inline-block', marginRight: '6px' }} />
              Active
            </>
          ) : (
            <>
              <CircleIcon size={16} style={{ display: 'inline-block', marginRight: '6px' }} />
              Inactive
            </>
          )}
        </div>
        {event.source === "api" && (
          <div className="api-source">
            <WifiIcon size={16} style={{ display: 'inline-block', marginRight: '6px' }} />
            From API
          </div>
        )}
      </div>

      <div className="event-details-info">
        <h3>Event Description</h3>
        <p>{event.desc}</p>
        {event.image && (
          <img 
            src={event.image} 
            alt={event.name}
            className="event-image"
            style={{ maxWidth: "100%", marginTop: "15px" }}
          />
        )}
      </div>

      <div className="action-buttons">
        <button 
          onClick={() => toggleEventStatus(event.id)}
          className={`toggle-btn ${event.status}`}
        >
          {event.status === "active" ? "Deactivate Event" : "Activate Event"}
        </button>

        <button 
          onClick={() => navigate("/events")}
          className="back-btn"
        >
          <ArrowLeftIcon size={18} style={{ display: 'inline-block', marginRight: '6px' }} />
          Back to Events
        </button>
      </div>

    </div>
  );
}

export default EventDetails;