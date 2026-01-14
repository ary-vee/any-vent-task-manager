import { useState } from "react";
import { useEvents } from "../context/EventContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Form, Button, Container } from "react-bootstrap";
import { v4 as uuidv4 } from "uuid";

export default function AddEvent() {
  const { addEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    description: "",
    location: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.date || !form.time) {
      alert("Please fill in required fields");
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
          <Button type="submit" className="w-100 w-md-auto">
            Create Event
          </Button>
        </Form>
      </div>
    </Container>
  );
}
