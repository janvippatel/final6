import '../styles/globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Layout from '../components/Layout';
import { SWRConfig } from 'swr';
import RouteGuard from '../components/RouteGuard'; // Import the RouteGuard

// Fetcher function for SWR
function fetcher(url) {
    return fetch(url).then(async (res) => {
        if (!res.ok) {
            const error = new Error('An error occurred while fetching the data.');
            error.info = await res.json();
            error.status = res.status;
            throw error;
        }
        return res.json();
    });
}

export default function App({ Component, pageProps }) {
    return (
        <SWRConfig value={{ fetcher }}>
            <RouteGuard>
                <Layout>
                    <Component {...pageProps} />
                </Layout>
            </RouteGuard>
        </SWRConfig>
    );
}
