"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Card, Nav, Table, ProgressBar, Badge, Button,Form} from "react-bootstrap";
import "./styles.css";

export default function DashboardBody() {
  // Dummy data
  const stats = [
    { id: 1, title: "Users", value: "4,128", delta: "+3.2%" },
    { id: 2, title: "Sessions", value: "12,430", delta: "-1.1%" },
    { id: 3, title: "Revenue", value: "$18,240", delta: "+8.8%" },
    { id: 4, title: "Conversion", value: "3.2%", delta: "+0.4%" },
  ];

  const recentActivities = [
    { id: 1, user: "Alice" , action: "Published article 'Design Systems'", time: "2h ago" },
    { id: 2, user: "Bob" , action: "Commented on 'React Tips'", time: "4h ago" },
    { id: 3, user: "Charlie" , action: "Updated profile", time: "1d ago" },
  ];

  const topArticles = [
    { id: 1, title: "How to build a dashboard", views: 12430 },
    { id: 2, title: "Next.js best practices", views: 8421 },
    { id: 3, title: "React + Bootstrap layout tips", views: 6210 },
  ];

  return (
    <>
      <Container fluid>
        <Row>
          <Col md={10}>
            <Row className="g-3">
              {stats.map((s) => (
                <Col key={s.id} sm={6} lg={3}>
                  <Card className="h-100">
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-start">
                        <div>
                          <Card.Title className="mb-1">{s.title}</Card.Title>
                          <h3 className="fw-bold">{s.value}</h3>
                        </div>
                        <Badge bg={s.delta.startsWith("+") ? "success" : "danger"}>{s.delta}</Badge>
                      </div>
                      <div className="mt-3">
                        <ProgressBar now={Math.min(100, Math.abs(parseFloat(s.delta) * 10) || 50)} />
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <Row className="mt-3 g-3">
              <Col lg={8}>
                <Card>
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="mb-0">Traffic Overview</h5>
                      <Form.Select size="sm" style={{ width: "auto" }}>
                        <option>7d</option>
                        <option>30d</option>
                        <option>12m</option>
                      </Form.Select>
                    </div>

                    <div className="chart-placeholder">
                      <svg width="100%" height="240" viewBox="0 0 100 40" preserveAspectRatio="none">
                        <polyline
                          fill="none"
                          stroke="#0d6efd"
                          strokeWidth="1.5"
                          points="0,30 10,24 20,28 30,14 40,18 50,12 60,16 70,8 80,12 90,6 100,10"
                        />
                      </svg>
                    </div>

                    <div className="d-flex justify-content-between mt-3 small text-muted">
                      <div>Visits: 12,430</div>
                      <div>Unique: 8,421</div>
                      <div>Bounce: 42%</div>
                    </div>
                  </Card.Body>
                </Card>

                <Card className="mt-3 mb-5">
                  <Card.Body>
                    <h5 className="mb-3">Recent Activity</h5>
                    <ul className="list-unstyled mb-0">
                      {recentActivities.map((r) => (
                        <li key={r.id} className="mb-2">
                          <strong>{r.user}</strong> — {r.action} <span className="text-muted">· {r.time}</span>
                        </li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>

              <Col lg={4}>
                <Card>
                  <Card.Body>
                    <h5 className="mb-3">Top Articles</h5>
                    <Table responsive borderless size="sm" className="mb-0">
                      <tbody>
                        {topArticles.map((a) => (
                          <tr key={a.id}>
                            <td>{a.title}</td>
                            <td className="text-end text-muted">{a.views.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card.Body>
                </Card>

                <Card className="mt-3">
                  <Card.Body>
                    <h6>Storage</h6>
                    <div className="d-flex justify-content-between align-items-center mb-2 small text-muted">
                      <div>Usage</div>
                      <div>32GB / 128GB</div>
                    </div>
                    <ProgressBar now={25} />
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
          <Col md={2} className="sidebar d-none d-md-block">
            <Card className="mb-3 sidebar-card">
              <Card.Body>
                <Nav className="flex-column">
                  <Nav.Link href="#" active>Overview</Nav.Link>
                  <Nav.Link href="#">Articles</Nav.Link>
                  <Nav.Link href="#">Analytics</Nav.Link>
                </Nav>
              </Card.Body>
            </Card>

            <Card>
              <Card.Body>
                <h6 className="mb-2">Quick Actions</h6>
                <div style={{display:"flex"}}>
                    <Button size="sm" className="mr-2">
                        New Article
                    </Button>
                    <Button size="sm">
                        Upload
                    </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}
