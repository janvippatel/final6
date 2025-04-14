import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAtom } from 'jotai';
import { favouritesAtom, searchHistoryAtom } from '../store'; 
import { getFavourites, getHistory } from '../lib/userData'; 

///
import { readToken,removeToken } from '@/lib/authenticate';

const PUBLIC_PATHS = ['/login', '/register'];

export default function RouteGuard({ children }) {
    const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
    const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
    const router = useRouter();

    useEffect(() => {
        
        const updateAtoms = async () => {
         
            const token = localStorage.getItem('access_token');
            if (!token) {
                
                //router.push('/login');
                return;
            }

        
            const fetchedFavourites = await getFavourites();
            const fetchedHistory = await getHistory();

            setFavouritesList(fetchedFavourites);
            setSearchHistory(fetchedHistory);
        };

        
        updateAtoms();
    }, [setFavouritesList, setSearchHistory, router]);

  
    if (PUBLIC_PATHS.includes(router.pathname)) {
        return <>{children}</>;
    }

    
    return (
        <>
            <>{children}</>
        </>
    );
}
