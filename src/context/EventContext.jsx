import { createContext, useContext, useState, useEffect } from "react";

/**
 * @typedef {Object} Event
 * @property {string} id Unique identifier for the event
 * @property {string} title Name of the event
 * @property {string} date Event date (YYYY-MM-DD)
 * @property {string} time Event time (HH:mm)
 * @property {string} location Where the event takes place
 * @property {string} description Extra notes about the event
 */

/**
 * @typedef {Object} EventContextType
 * @property {Event[]} events All stored events
 * @property {(event: Event) => void} addEvent Adds a new event
 * @property {(id: string, updatedEvent: Event) => void} updateEvent Updates an existing event
 * @property {(id: string) => void} deleteEvent Deletes an event
 * @property {(id: string) => Event | undefined} getEventById Returns a single event
 */

/**
 * React context that stores all event data and actions
 * @type {React.Context<EventContextType>}
 */
const EventContext = createContext(null);

/**
 * Provides event state and functions to the entire application
 * Handles localStorage persistence
 */
export function EventProvider({ children }) {
  /**
   * List of all events
   * @type {[Event[], Function]}
   */
  const [events, setEvents] = useState([]);

  /**
   * Load events from localStorage when the app starts
   */
  useEffect(() => {
    const stored = localStorage.getItem("events");
    if (stored) {
      setEvents(JSON.parse(stored));
    }
  }, []);

  /**
   * Save events to localStorage whenever they change
   */
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  /**
   * Adds a new event
   * @param {Event} event New event object
   */
  function addEvent(event) {
    setEvents((prev) => [...prev, event]);
  }

  /**
   * Updates an existing event
   * @param {string} id Event ID
   * @param {Event} updatedEvent New event data
   */
  function updateEvent(id, updatedEvent) {
    setEvents((prev) =>
      prev.map((event) => (event.id === id ? updatedEvent : event))
    );
  }

  /**
   * Deletes an event
   * @param {string} id Event ID
   */
  function deleteEvent(id) {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  }

  /**
   * Returns a single event by ID
   * @param {string} id Event ID
   * @returns {Event | undefined}
   */
  function getEventById(id) {
    return events.find((event) => event.id === id);
  }

  return (
    <EventContext.Provider
      value={{ events, addEvent, updateEvent, deleteEvent, getEventById }}
    >
      {children}
    </EventContext.Provider>
  );
}

/**
 * Custom hook to access event data and actions
 * @returns {EventContextType}
 */
export function useEvents() {
  return useContext(EventContext);
}
