import { useState } from "react";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Form, Button, Container } from "react-bootstrap";
import { v4 as uuidv4 } from "uuid";

/**
 * AddEvent page
 * Allows a logged-in user to create a new event and save it to the EventContext.
 * Validates required fields before submission.
 */
export default function AddEvent() {
  const { addEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  /**
   * Local form state for the event being created
   * @type {{title: string, date: string, time: string, description: string, location: string}}
   */
  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    description: "",
    location: "",
  });

  /**
   * Handles changes to any input field
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e
   */
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Validates and submits the form.
   * Creates a new event linked to the logged-in user.
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔐 Validation (lock this in)
    if (!form.title.trim()) {
      alert("Event title is required.");
      return;
    }
    if (!form.date) {
      alert("Event date is required.");
      return;
    }
    if (!form.time) {
      alert("Event time is required.");
      return;
    }

    addEvent({
      id: uuidv4(),
      ...form,
      userId: user.id,
    });

    navigate("/dashboard");
  };

  return (
    <Container className="mt-4">
      <div className="mx-auto" style={{ maxWidth: "600px" }}>
        <h2>Add Event</h2>

        <Form onSubmit={handleSubmit}>
          <Form.Control
            name="title"
            placeholder="Event Name"
            value={form.title}
            onChange={handleChange}
            className="mb-3"
            required
          />

          <Form.Control
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="mb-3"
            required
          />

          <Form.Control
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            className="mb-3"
            required
          />

          <Form.Control
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            className="mb-3"
          />

          <Form.Control
            as="textarea"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="mb-3"
          />

          <Button type="submit" className="w-100 w-md-auto">
            Create Event
          </Button>
        </Form>
      </div>
    </Container>
  );
}
