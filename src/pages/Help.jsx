import { Container } from "react-bootstrap";

/**
 * Help page
 * Provides users with instructions on how to use the Event Planner app,
 * including registration, login, event creation, editing, deletion,
 * and navigation tips.
 */
export default function Help() {
  return (
    <Container className="mt-4">
      <h2 className="mb-3">Help & Instructions</h2>
      <hr />

      <h4>Getting Started</h4>
      <h2 className="mb-3">ANY-VENT Help & Instructions</h2>

      <p className="mb-3">
        To use <strong>ANY-VENT</strong>, first <strong>register</strong> with your name,
        email, username, and password. Once registered, <strong>log in</strong>{" "}
        to access your dashboard.
      </p>

      <h4>Dashboard</h4>
      <p className="mb-3">
        The dashboard displays all your upcoming events. Each event card shows
        the event name, date, time, location, and description. <br />
        You can also edit or delete events from here using the buttons on each
        card.
      </p>

      <h4>Adding Events</h4>
      <p className="mb-3">
        Click the <strong>Add Event</strong> link in the navbar to create a new
        event. <br />
        Fill in all required fields and submit. Your event will immediately
        appear in your dashboard.
      </p>

      <h4>Editing and Deleting Events</h4>
      <p className="mb-3">
        On your dashboard, click <strong>Edit</strong> to modify an event’s
        details, or <strong>Delete</strong> to remove it permanently. All
        changes update instantly in the app.
      </p>

      <h4>Navigation</h4>
      <p className="mb-3">
        Use the navbar at the top to switch between Dashboard, Add Event, and
        Help. You can also logout from any page.
      </p>

      <h4>Tips for Organizing Events</h4>
      <ul className="mb-3">
        <li>Keep event titles clear and concise.</li>
        <li>Include location and time for easy reference.</li>
        <li>Use the description field for extra notes or reminders.</li>
        <li>
          Regularly update or delete past events to keep your dashboard clean.
        </li>
      </ul>
    </Container>
  );
}
