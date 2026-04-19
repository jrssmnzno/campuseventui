import { useState } from "react";
import { useEvents } from "../context/useEvents";
import { SettingsIcon, PlusIcon, ListIcon, CheckIcon, CircleIcon, TrashIcon, SparklesIcon } from "../components/Icons";
import "../styles/Dashboard.css";

function Dashboard() {

  const { events, addEvent, deleteEvent, toggleEventStatus } = useEvents();
  const [formData, setFormData] = useState({
    name: "",
    desc: "",
    image: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.desc) {
      alert("Please fill in all fields");
      return;
    }

    addEvent({
      name: formData.name,
      desc: formData.desc,
      image: formData.image || "https://via.placeholder.com/400x300?text=Event"
    });

    setFormData({ name: "", desc: "", image: "" });
  };

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <h1>
          <SettingsIcon size={40} style={{ display: 'inline-block', marginRight: '10px' }} />
          Admin Dashboard
        </h1>
        <p>Manage all campus events from here</p>
      </div>

      <div className="dashboard-content">
        
        {/* Add Event Form */}
        <div className="dashboard-form-section">
          <h2>
            <PlusIcon size={24} style={{ display: 'inline-block', marginRight: '8px' }} />
            Add New Event
          </h2>
          <form onSubmit={handleAddEvent}>
            
            <div className="form-group">
              <label>Event Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g., Tech Meetup 2026"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="desc"
                value={formData.desc}
                onChange={handleInputChange}
                placeholder="Describe the event..."
                required
              />
            </div>

            <div className="form-group">
              <label>Image URL (optional)</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <button type="submit" className="form-submit-btn">
              <SparklesIcon size={18} style={{ display: 'inline-block', marginRight: '6px' }} />
              Create Event
            </button>
          </form>
        </div>

        {/* Events Management */}
        <div className="dashboard-events-section">
          <h2>
            <ListIcon size={24} style={{ display: 'inline-block', marginRight: '8px' }} />
            Manage Events 
            <span className="events-count-badge">{events.length}</span>
          </h2>
          
          {events.length === 0 ? (
            <div className="empty-state">
              <p>No events yet. Create your first event!</p>
            </div>
          ) : (
            <table className="events-table">
              <thead>
                <tr>
                  <th>Event Name</th>
                  <th>Description</th>
                  <th style={{ textAlign: "center" }}>Status</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td className="event-name">{event.name}</td>
                    <td>{event.desc.substring(0, 50)}...</td>
                    <td style={{ textAlign: "center" }}>
                      <span className={`event-status ${event.status}`}>
                        {event.status === "active" ? (
                          <>
                            <CheckIcon size={14} style={{ display: 'inline-block', marginRight: '4px' }} />
                            Active
                          </>
                        ) : (
                          <>
                            <CircleIcon size={14} style={{ display: 'inline-block', marginRight: '4px' }} />
                            Inactive
                          </>
                        )}
                      </span>
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <div className="event-actions">
                        <button
                          onClick={() => toggleEventStatus(event.id)}
                          className={`action-btn action-btn-toggle ${event.status}`}
                        >
                          {event.status === "active" ? "Deactivate" : "Activate"}
                        </button>
                        <button
                          onClick={() => deleteEvent(event.id)}
                          className="action-btn action-btn-delete"
                          title="Delete"
                        >
                          <TrashIcon size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>

    </div>
  );
}

export default Dashboard;