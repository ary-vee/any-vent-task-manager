import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const EventContext = createContext();

export function EventProvider({ children }) {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);

  // Load all events from storage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(stored);
  }, []);

  // Persist all events
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  // Create
  const addEvent = (event) => {
    setEvents((prev) => [...prev, event]);
  };

  // Delete
  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  // Update
  const updateEvent = (updatedEvent) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === updatedEvent.id ? updatedEvent : e))
    );
  };

  // Only show logged-in user's events
  const userEvents = events.filter((e) => e.userId === user?.id);

  return (
    <EventContext.Provider
      value={{
        events: userEvents,
        addEvent,
        deleteEvent,
        updateEvent
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export const useEvents = () => useContext(EventContext);
