import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Container, Row, Col } from "react-bootstrap";
import product from "./product";
import "./App.css";

const firstName = "emmanuel";

function GoMyCode() {
  return (
    <div className="min-vh-100 bg-light d-flex flex-column align-items-center justify-content-center p-4">
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={4}>
            <Card className="shadow border-0 rounded-4 overflow-hidden">
              <Card.Img variant="top" src="./riz.jpg" alt={product.name} />

              <Card.Body className="p-4 text-center">
                <h3 className="fw-bold text-dark">{product.name}</h3>

                <p className="text-success fs-5 mb-2">{product.price}</p>

                <p className="text-muted">{product.description}</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <div className="mt-5 text-center">
          <h2 className="fs-2 fw-light text-secondary">
            {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
          </h2>
          {firstName && (
            <p className="mt-2 text-muted">Welcome to our product showcase.</p>
          )}
        </div>
      </Container>
    </div>
  );
}

export default GoMyCode;
