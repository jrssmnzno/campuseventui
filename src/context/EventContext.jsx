import { createContext, useReducer } from "react";

export const EventContext = createContext();

const initialState = {
  events: [
    {
      id: 1,
      name: "IT Week 2026",
      desc: "A week full of tech activities and competitions.",
      image: "https://www.japan-it.jp/content/dam/sitebuilder/rxjp/japan-it-week/images/en/nagoya/common/top/itn_top_hero.jpg/_jcr_content/renditions/original.image_file.1919.732.file/845130023/itn_top_hero.jpg",
      status: "active"
    },
    {
      id: 2,
      name: "Hackathon 2026",
      desc: "Build and innovate within 24 hours.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
      status: "active"
    },
    {
      id: 3,
      name: "Tech Conference 2026",
      desc: "Learn from industry experts.",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
      status: "active"
    }
  ],
  apiData: [],
  isLoading: false,
  error: null,
  notification: null
};

function eventReducer(state, action) {
  switch (action.type) {
    case "ADD_EVENT": {
      const newEvent = {
        id: Math.max(...state.events.map(e => e.id), 0) + 1,
        ...action.payload,
        status: action.payload.status || "active"
      };
      return {
        ...state,
        events: [...state.events, newEvent]
      };
    }

    case "DELETE_EVENT":
      return {
        ...state,
        events: state.events.filter(event => event.id !== action.payload)
      };

    case "TOGGLE_EVENT_STATUS": {
      return {
        ...state,
        events: state.events.map(event =>
          event.id === action.payload
            ? { ...event, status: event.status === "active" ? "inactive" : "active" }
            : event
        )
      };
    }

    case "FETCH_API_START":
      return {
        ...state,
        isLoading: true,
        error: null
      };

    case "FETCH_API_SUCCESS":
      return {
        ...state,
        apiData: action.payload,
        isLoading: false,
        error: null
      };

    case "FETCH_API_ERROR":
      return {
        ...state,
        isLoading: false,
        error: action.payload
      };

    case "SHOW_NOTIFICATION":
      return {
        ...state,
        notification: action.payload
      };

    case "HIDE_NOTIFICATION":
      return {
        ...state,
        notification: null
      };

    default:
      return state;
  }
}

export function EventProvider({ children }) {
  const [state, dispatch] = useReducer(eventReducer, initialState);

  const showNotification = (message, type = "success") => {
    dispatch({ type: "SHOW_NOTIFICATION", payload: { message, type } });
    setTimeout(() => {
      dispatch({ type: "HIDE_NOTIFICATION" });
    }, 3000);
  };

  const addEvent = (eventData) => {
    dispatch({ type: "ADD_EVENT", payload: eventData });
    showNotification("Event added successfully!", "success");
  };

  const deleteEvent = (id) => {
    dispatch({ type: "DELETE_EVENT", payload: id });
    showNotification("Event deleted successfully!", "success");
  };

  const toggleEventStatus = (id) => {
    dispatch({ type: "TOGGLE_EVENT_STATUS", payload: id });
    showNotification("Event status updated!", "success");
  };

  const fetchApiData = async () => {
    dispatch({ type: "FETCH_API_START" });
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      if (!response.ok) {
        throw new Error("Failed to fetch data from API");
      }
      const data = await response.json();
      // Transform API data to match event structure
      const transformedData = data.slice(0, 5).map((post, index) => ({
        id: 1000 + index,
        name: post.title,
        desc: post.body,
        image: `https://via.placeholder.com/400x300?text=Post+${post.id}`,
        status: "active",
        source: "api"
      }));
      dispatch({ type: "FETCH_API_SUCCESS", payload: transformedData });
      showNotification("API data loaded successfully!", "success");
    } catch (error) {
      dispatch({ type: "FETCH_API_ERROR", payload: error.message });
    }
  };

  const value = {
    events: state.events,
    apiData: state.apiData,
    isLoading: state.isLoading,
    error: state.error,
    notification: state.notification,
    addEvent,
    deleteEvent,
    toggleEventStatus,
    fetchApiData
  };

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  );
}
