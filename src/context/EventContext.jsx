import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const EventContext = createContext();

export function EventProvider({ children }) {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);

  // Load events from localStorage on app start
  useEffect(() => {
    const stored = localStorage.getItem("events");
    if (stored) {
      setEvents(JSON.parse(stored));
    }
  }, []);

  // Save events to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const addEvent = (eventData) => {
    const newEvent = {
      id: crypto.randomUUID(),
      userId: user.email, // tie event to logged-in user
      ...eventData,
    };

    setEvents((prev) => [...prev, newEvent]);
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  };

  const updateEvent = (id, updatedData) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id ? { ...event, ...updatedData } : event
      )
    );
  };

  // Only return events belonging to logged-in user
  const userEvents = events.filter((e) => e.userId === user?.email);

  return (
    <EventContext.Provider
      value={{ events: userEvents, addEvent, deleteEvent, updateEvent }}
    >
      {children}
    </EventContext.Provider>
  );
}

export const useEvents = () => useContext(EventContext);
