import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/useEvents";
import { LoadingIcon, AlertIcon } from "../components/Icons";
import "../Events.css";

function Events() {

  const { events, apiData, isLoading, error, deleteEvent, fetchApiData } = useEvents();

  useEffect(() => {
    fetchApiData();
  }, []);

  // Combine local events and API data
  const allEvents = [...events, ...apiData];

  return (
    <div className="events-container">

      <h2>Upcoming Events</h2>

      {/* Loading Message */}
      {isLoading && (
        <div className="loading-message">
          <LoadingIcon size={20} style={{ display: 'inline-block', marginRight: '10px' }} />
          Loading events from API...
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="error-message">
          <AlertIcon size={20} style={{ display: 'inline-block', marginRight: '10px' }} />
          Error: {error}
        </div>
      )}

      {/* Events Grid */}
      <div className="card-grid">
        
        {allEvents.length === 0 ? (
          <p>No events available</p>
        ) : (
          allEvents.map(event => (
            <div className="event-card" key={event.id}>
              
              <img 
                src={event.image} 
                alt={event.name} 
                className="event-image"
              />

              <h3>{event.name}</h3>
              <p>{event.desc}</p>
              <p style={{ fontSize: "0.9em", color: event.status === "active" ? "green" : "red" }}>
                Status: {event.status}
              </p>

              <div className="button-group">
                <Link to={`/events/${event.id}`} className="view-btn">
                  View Details
                </Link>
                <button 
                  onClick={() => deleteEvent(event.id)}
                  className="delete-btn"
                  title="Delete event"
                >
                  Delete
                </button>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default Events;