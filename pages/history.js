import { useAtom } from 'jotai';
import { useRouter } from 'next/router';
import { searchHistoryAtom } from '../store'; 
import { Button, ListGroup, Card } from 'react-bootstrap';
import { removeFromHistory } from '../lib/userData';  // Import removeFromHistory function
import styles from '../styles/History.module.css';

export default function History() {
    const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
    const router = useRouter();

    // Parse the history to object format
    let parsedHistory = [];
    searchHistory.forEach(h => {
        let params = new URLSearchParams(h);
        let entries = params.entries();
        parsedHistory.push(Object.fromEntries(entries));
    });

    // Handle history item click
    const historyClicked = (e, index) => {
        e.stopPropagation();
        router.push(`/artwork?${searchHistory[index]}`);
    };

    // Handle removing an item from history
    const removeHistoryClicked = async (e, index) => {
        e.stopPropagation();
        const updatedHistory = await removeFromHistory(searchHistory[index]);  // Remove from the backend
        setSearchHistory(updatedHistory);  // Update the local atom with the new history
    };

    return (
        <div className="container mt-5">
            <h2>Search History</h2>
            <ListGroup>
                {parsedHistory.length === 0 ? (
                    <Card>
                        <Card.Body>Nothing here. Try searching for some artwork!</Card.Body>
                    </Card>
                ) : (
                    parsedHistory.map((historyItem, index) => (
                        <ListGroup.Item
                            key={index}
                            className={styles.historyListItem}
                            onClick={(e) => historyClicked(e, index)}
                        >
                            {Object.keys(historyItem).map((key) => (
                                <span key={key}>
                                    {key}: <strong>{historyItem[key]}</strong>&nbsp;
                                </span>
                            ))}
                            <Button
                                className="float-end"
                                variant="danger"
                                size="sm"
                                onClick={(e) => removeHistoryClicked(e, index)}
                            >
                                &times;
                            </Button>
                        </ListGroup.Item>
                    ))
                )}
            </ListGroup>
        </div>
    );
}
