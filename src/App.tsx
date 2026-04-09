import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../amplify/data/resource';
import { useEffect, useState } from 'react';
import { Container, Form, Button, Table, Row, Col, Card, Badge, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const client = generateClient<Schema>();

function App() {
  const [restaurants, setRestaurants] = useState<Array<Schema['Restaurant']['type']>>([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    city: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Subscribe to real-time updates
    const subscription = client.models.Restaurant.observeQuery().subscribe({
      next: (data) => {
        setRestaurants([...data.items]);
        setError(null);
      },
      error: (err) => {
        console.error('Subscription error:', err);
        setError('Failed to load restaurants. Please refresh the page.');
      },
    });

    return () => subscription.unsubscribe();
  }, []);

  const createRestaurant = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.description || !formData.city) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await client.models.Restaurant.create({
        name: formData.name,
        description: formData.description,
        city: formData.city,
      });

      // Clear form
      setFormData({ name: '', description: '', city: '' });
    } catch (err) {
      console.error('Error creating restaurant:', err);
      setError('Error creating restaurant. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const deleteRestaurant = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
      return;
    }

    try {
      await client.models.Restaurant.delete({ id });
      setError(null);
    } catch (err) {
      console.error('Error deleting restaurant:', err);
      setError(`Failed to delete "${name}". Please try again.`);
    }
  };

  return (
    <Authenticator>
      {({ signOut, user }) => (
        <div className="App">
          <nav className="navbar navbar-dark bg-primary mb-4 shadow-sm">
            <Container>
              <span className="navbar-brand mb-0 h1">
                🍽️ Restaurant Manager
                <Badge bg="light" text="dark" className="ms-2">Gen 2</Badge>
              </span>
              <div className="text-white d-flex align-items-center">
                <span className="me-3">
                  👤 {user?.signInDetails?.loginId || 'User'}
                </span>
                <Button 
                  variant="outline-light" 
                  size="sm"
                  onClick={signOut}
                >
                  Sign out
                </Button>
              </div>
            </Container>
          </nav>

          <Container>
            {error && (
              <Alert variant="danger" dismissible onClose={() => setError(null)}>
                {error}
              </Alert>
            )}

            <Row className="mb-4">
              <Col lg={4} md={12} className="mb-4 mb-lg-0">
                <Card className="h-100">
                  <Card.Header className="bg-primary text-white">
                    <h5 className="mb-0">➕ Add New Restaurant</h5>
                  </Card.Header>
                  <Card.Body>
                    <Form onSubmit={createRestaurant}>
                      <Form.Group className="mb-3" controlId="formName">
                        <Form.Label>Restaurant Name</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="e.g., Pizza Paradise"
                          value={formData.name}
                          onChange={(e) => 
                            setFormData({ ...formData, name: e.target.value })
                          }
                          disabled={loading}
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formDescription">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={3}
                          placeholder="e.g., Best pizza in town with authentic Italian recipes"
                          value={formData.description}
                          onChange={(e) => 
                            setFormData({ ...formData, description: e.target.value })
                          }
                          disabled={loading}
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3" controlId="formCity">
                        <Form.Label>City</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="e.g., New York"
                          value={formData.city}
                          onChange={(e) => 
                            setFormData({ ...formData, city: e.target.value })
                          }
                          disabled={loading}
                          required
                        />
                      </Form.Group>

                      <div className="d-grid">
                        <Button 
                          variant="primary" 
                          type="submit" 
                          disabled={loading}
                          size="lg"
                        >
                          {loading ? 'Adding...' : 'Add Restaurant'}
                        </Button>
                      </div>
                    </Form>
                  </Card.Body>
                </Card>
              </Col>

              <Col lg={8} md={12}>
                <Card>
                  <Card.Header className="bg-white d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">📋 All Restaurants</h5>
                    <Badge bg="primary" pill>
                      {restaurants.length} {restaurants.length === 1 ? 'Restaurant' : 'Restaurants'}
                    </Badge>
                  </Card.Header>
                  <Card.Body className="p-0">
                    {restaurants.length > 0 ? (
                      <div className="table-responsive">
                        <Table striped hover className="mb-0">
                          <thead className="table-light">
                            <tr>
                              <th style={{ width: '50px' }}>#</th>
                              <th>Name</th>
                              <th>Description</th>
                              <th>City</th>
                              <th style={{ width: '100px' }}>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {restaurants.map((restaurant, index) => (
                              <tr key={restaurant.id}>
                                <td className="text-muted">{index + 1}</td>
                                <td>
                                  <strong>{restaurant.name}</strong>
                                </td>
                                <td className="text-muted">
                                  {restaurant.description}
                                </td>
                                <td>
                                  <Badge bg="secondary" pill>
                                    {restaurant.city}
                                  </Badge>
                                </td>
                                <td>
                                  <Button
                                    variant="outline-danger"
                                    size="sm"
                                    onClick={() => deleteRestaurant(restaurant.id, restaurant.name)}
                                  >
                                    Delete
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </Table>
                      </div>
                    ) : (
                      <div className="text-center py-5">
                        <p className="text-muted mb-0">
                          📭 No restaurants yet. Add your first restaurant to get started!
                        </p>
                      </div>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <Row className="mt-4">
              <Col>
                <Card bg="light">
                  <Card.Body>
                    <Card.Text className="text-muted mb-0 small">
                      💡 <strong>Tip:</strong> Open this app in multiple browser windows to see real-time synchronization in action!
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </div>
      )}
    </Authenticator>
  );
}

export default App;
