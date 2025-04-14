// import { useState, useEffect } from 'react';
// import { useRouter } from 'next/router';
// import useSWR from 'swr';
// import { Row, Col, Pagination, Card } from 'react-bootstrap';
// import ArtworkCard from '../../components/ArtworkCard';
// import Error from 'next/error';
// import validObjectIDList from '@/public/data/validObjectIDList.json';


// const PER_PAGE = 12;

// const fetcher = async (url) => {
//   const res = await fetch(url);
//   if (!res.ok) {
//     throw new Error('An error occurred while fetching the data.');
//   }
//   return res.json();
// };

// export default function Artwork() {
//   const router = useRouter();
//   const [artworkList, setArtworkList] = useState(null);
//   const [page, setPage] = useState(1);
  
//   // Get query string for API request
//   let finalQuery = router.asPath.split('?')[1];

//   const { data, error } = useSWR(
//     finalQuery ? `https://collectionapi.metmuseum.org/public/collection/v1/search?${finalQuery}` : null,
//     fetcher
//   );

//   useEffect(() => {
//     if (data) {
//       let results = [];
//       for (let i = 0; i < data.objectIDs.length; i += PER_PAGE) {
//         const chunk = data.objectIDs.slice(i, i + PER_PAGE);
//         results.push(chunk);
//       }
//       setArtworkList(results);
//       setPage(1); // reset page to 1 on new data
//     }
//   }, [data]);

//   if (error) return <Error statusCode={404} />;
//   if (!artworkList) return null;

//   // Handle page change
//   const previousPage = () => {
//     if (page > 1) setPage(page - 1);
//   };

//   const nextPage = () => {
//     if (page < artworkList.length) setPage(page + 1);
//   };

//   return (
//     <div>
//       <Row className="gy-4">
//         {artworkList.length > 0 ? (
//           artworkList[page - 1].map((currentObjectID) => (
//             <Col lg={3} key={currentObjectID}>
//               <ArtworkCard objectID={currentObjectID} />
//             </Col>
//           ))
//         ) : (
//           <Card>
//             <Card.Body>
//               <h4>Nothing Here. Try searching for something else.</h4>
//             </Card.Body>
//           </Card>
//         )}
//       </Row>

//       {artworkList.length > 0 && (
//         <Row>
//           <Col>
//             <Pagination>
//               <Pagination.Prev onClick={previousPage} />
//               <Pagination.Item>{page}</Pagination.Item>
//               <Pagination.Next onClick={nextPage} />
//             </Pagination>
//           </Col>
//         </Row>
//       )}
//     </div>
//   );
// }



import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import useSWR from 'swr';
import { Row, Col, Pagination, Card } from 'react-bootstrap';
import ArtworkCard from '../../components/ArtworkCard';
import Error from 'next/error';
import validObjectIDList from '@/public/data/validObjectIDList.json'; // Import validObjectIDList

const PER_PAGE = 12;

const fetcher = async (url) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('An error occurred while fetching the data.');
  }
  return res.json();
};

export default function Artwork() {
  const router = useRouter();
  const [artworkList, setArtworkList] = useState(null);
  const [page, setPage] = useState(1);

  // Get query string for API request
  let finalQuery = router.asPath.split('?')[1];

  const { data, error } = useSWR(
    finalQuery ? `https://collectionapi.metmuseum.org/public/collection/v1/search?${finalQuery}` : null,
    fetcher
  );

  useEffect(() => {
    if (data) {
      // Filter invalid objectIDs
      let filteredResults = validObjectIDList.objectIDs.filter(x => data.objectIDs?.includes(x));
      
      // Chunk the filtered results
      let results = [];
      for (let i = 0; i < filteredResults.length; i += PER_PAGE) {
        const chunk = filteredResults.slice(i, i + PER_PAGE);
        results.push(chunk);
      }

      // Update the state with filtered and chunked results
      setArtworkList(results);
      setPage(1); // reset page to 1 on new data
    }
  }, [data]);

  if (error) return <Error statusCode={404} />;
  if (!artworkList) return null;

  // Handle page change
  const previousPage = () => {
    if (page > 1) setPage(page - 1);
  };

  const nextPage = () => {
    if (page < artworkList.length) setPage(page + 1);
  };

  return (
    <div>
      <Row className="gy-4">
        {artworkList.length > 0 ? (
          artworkList[page - 1].map((currentObjectID) => (
            <Col lg={3} key={currentObjectID}>
              <ArtworkCard objectID={currentObjectID} />
            </Col>
          ))
        ) : (
          <Card>
            <Card.Body>
              <h4>Nothing Here. Try searching for something else.</h4>
            </Card.Body>
          </Card>
        )}
      </Row>

      {artworkList.length > 0 && (
        <Row>
          <Col>
            <Pagination>
              <Pagination.Prev onClick={previousPage} />
              <Pagination.Item>{page}</Pagination.Item>
              <Pagination.Next onClick={nextPage} />
            </Pagination>
          </Col>
        </Row>
      )}
    </div>
  );
}
