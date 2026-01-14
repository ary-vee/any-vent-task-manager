import { useParams, useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventContext";
import { useState } from "react";
import { Form, Button, Container } from "react-bootstrap";

export default function EditEvent() {
  const { id } = useParams();
  const { events, updateEvent } = useEvents();
  const navigate = useNavigate();

  const event = events.find((e) => e.id === id);
  const [form, setForm] = useState(event || {});

  if (!event) return <p className="mt-4 text-center">Event not found</p>;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateEvent(form);
    navigate("/dashboard");
  };

  return (
    <Container className="mt-4">
      <h2>Edit Event</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Control
          name="title"
          placeholder="Event Name"
          value={form.title}
          onChange={handleChange}
          className="mb-3"
        />
        <Form.Control
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="mb-3"
        />
        <Form.Control
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          className="mb-3"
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
        <Button type="submit" className="w-100 w-md-auto">Save Changes</Button>
      </Form>
    </Container>
  );
}
