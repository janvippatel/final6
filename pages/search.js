import { useForm } from "react-hook-form";
import { useRouter } from "next/router";
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { useAtom } from 'jotai';  
import { searchHistoryAtom } from '../store';  
import { useState } from 'react';

export default function AdvancedSearch() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [searchQuery, setSearchQuery] = useState('');

  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom); 
  const router = useRouter();
  
  const submitForm = (data) => {
    let queryString = `title=true`; 

    if (data.geoLocation) queryString += `&geoLocation=${data.geoLocation}`;
    if (data.medium) queryString += `&medium=${data.medium}`;
    queryString += `&isOnView=${data.isOnView ? "true" : "false"}`;
    queryString += `&isHighlight=${data.isHighlight ? "true" : "false"}`;
    queryString += `&q=${data.q}`;

  
    setSearchHistory(current => [...current, queryString]);

    
    router.push(`/Artwork?${queryString}`);
  };

  return (
    <Container>
        <br></br>
        <br></br>
        <Form onSubmit={handleSubmit(submitForm)}>
            <Row>
                <Col>
                    <Form.Group className="mb-3">
                        <Form.Label>Search Query</Form.Label>
                        <Form.Control 
                            type="text" 
                            {...register("q", { required: true })} 
                            className={errors.q ? "is-invalid" : ""} 
                        />
                    </Form.Group>
                </Col>
            </Row>
            <Row>
                <Col md={4}>
                    <Form.Label>Search By</Form.Label>
                    <Form.Select {...register("searchBy")} className="mb-3">
                        <option value="title">Title</option>
                        <option value="tags">Tags</option>
                        <option value="artistOrCulture">Artist or Culture</option>
                    </Form.Select>
                </Col>
                <Col md={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Geo Location</Form.Label>
                        <Form.Control type="text" {...register("geoLocation")} />
                        <Form.Text className="text-muted">
                            Case-sensitive (e.g., "Europe", "France", "Paris", "China", "New York"), use | for multiple values.
                        </Form.Text>
                    </Form.Group>
                </Col>
                <Col md={4}>
                    <Form.Group className="mb-3">
                        <Form.Label>Medium</Form.Label>
                        <Form.Control type="text" {...register("medium")} />
                        <Form.Text className="text-muted">
                            Case-sensitive (e.g., "Ceramics", "Furniture", "Paintings", "Sculpture"), use | for multiple values.
                        </Form.Text>
                    </Form.Group>
                </Col>
            </Row>
            <Row>
                <Col>
                    <Form.Check type="checkbox" label="Highlighted" {...register("isHighlight")} />
                    <Form.Check type="checkbox" label="Currently on View" {...register("isOnView")} />
                </Col>
            </Row>
            <Row>
                <Col>
                    <br />
                    <Button variant="primary" type="submit">
                        Search
                    </Button>
                </Col>
            </Row>
        </Form>
    </Container>
  );
}



