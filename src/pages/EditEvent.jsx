import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { useState } from "react";
import { Form, Button, Container } from "react-bootstrap";

/**
 * EditEvent page
 * Allows a user to edit an existing event.
 * Loads the event from EventContext using the URL parameter.
 */
export default function EditEvent() {
  const { id } = useParams();
  const { events, updateEvent } = useEvents();
  const navigate = useNavigate();

  /**
   * The event being edited
   * @type {Object | undefined}
   */
  const event = events.find((e) => e.id === id);

  /**
   * Local state for the form fields
   * @type {Object}
   */
  const [form, setForm] = useState(event || {});

  if (!event) return <p className="mt-4 text-center">Event not found</p>;

  /**
   * Updates form state when inputs change
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>} e
   */
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Validates and saves the updated event
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // 🔐 Validation (lock this in)
    if (!form.title?.trim()) {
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

    updateEvent(form);
    navigate("/dashboard");
  };

  return (
    <Container className="mt-4">
      <div className="mx-auto" style={{ maxWidth: "600px" }}>
        <h2>Edit Event</h2>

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
            Save Changes
          </Button>
        </Form>
      </div>
    </Container>
  );
}
