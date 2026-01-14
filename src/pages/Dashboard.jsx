import { useEvents } from "../context/EventContext";
import { Card, Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

/**
 * Dashboard page
 * Displays all events belonging to the currently logged-in user.
 * Events are sorted by date and time (earliest first).
 * Users can edit or delete their events from this page.
 */
export default function Dashboard() {
  const { events, deleteEvent } = useEvents();
  const navigate = useNavigate();

  /**
   * Sorted list of events by date and time (ascending).
   * @type {Array<Object>}
   */
  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.date + " " + a.time) - new Date(b.date + " " + b.time)
  );

  return (
    <Container className="mt-4">
      <h2 className="mb-4">Your Events</h2>

      {/* Empty state when no events exist */}
      {events.length === 0 && (
        <div className="text-center my-4">
          <p className="text-muted mb-3">No events yet. Add one!</p>
          <Button onClick={() => navigate("/add")}>Add Event</Button>
        </div>
      )}

      <Row className="g-3">
        {sortedEvents.map((event) => (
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
                  {/* Navigate to Edit page */}
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => navigate(`/edit/${event.id}`)}
                  >
                    Edit
                  </Button>

                  {/* Delete with confirmation */}
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this event?"
                        )
                      ) {
                        deleteEvent(event.id);
                      }
                    }}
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
