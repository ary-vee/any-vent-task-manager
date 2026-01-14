import { useEvents } from "../context/EventContext";
import { Card, Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { events, deleteEvent } = useEvents();
  const navigate = useNavigate();

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Your Events</h2>

      {events.length === 0 && (
        <p className="text-muted">No events yet. Add one!</p>
      )}

      <Row className="g-3">
        {events.map((event) => (
          <Col key={event.id} xs={12} sm={6} md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>{event.title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  {event.date} @ {event.time}
                </Card.Subtitle>
                <Card.Text>{event.description}</Card.Text>
                <small className="text-muted">{event.location}</small>

                <div className="d-flex justify-content-between mt-3">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => navigate(`/edit/${event.id}`)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => deleteEvent(event.id)}
                  >
                    Delete
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
