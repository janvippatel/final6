import { useAtom } from 'jotai';
import { favouritesAtom } from '../store';
import ArtworkCard from '@/components/ArtworkCard';
import { Card, Row, Col, Button } from 'react-bootstrap';
import ArtworkCardDetail from '../components/ArtworkCardDetail';

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom); 


  if (favouritesList === undefined) {
    return <div>Loading...</div>;  
  }

  if (favouritesList.length === 0) {
    return (
      <div>
        <h2>No favourites yet!</h2>
        <p>Try adding some new artwork to the list.</p>
      </div>
    );
  }

  return (
    <>
      {favouritesList.length > 0 ? (
        <Row className="gy-4">
          {favouritesList.map(objID => (
            <Col lg={3} key={objID}>
              <ArtworkCard objectID={objID} />
            </Col>
          ))}
        </Row>
      ) : (
        <Card>
          <Card.Body>
            <h4>Nothing Here</h4>
            Try adding some new artwork to the list.
          </Card.Body>
        </Card>
      )}
    </>
  );
}
