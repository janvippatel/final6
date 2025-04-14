import { getToken } from './authenticate';

const API = process.env.NEXT_PUBLIC_API_URL;

async function fetchWithAuth(url, method = 'GET') {
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `JWT ${getToken()}`,
    },
  });

  if (res.ok) {
    return await res.json();
  }

  return [];
}


export async function getFavourites() {
  return fetchWithAuth(`${API}/api/user/favourites`);
}

export async function addToFavourites(id) {
  return fetchWithAuth(`${API}/api/user/favourites/${id}`, 'PUT');
}

export async function removeFromFavourites(id) {
  return fetchWithAuth(`${API}/api/user/favourites/${id}`, 'DELETE');
}

///////////
export async function getHistory() {
  return fetchWithAuth(`${API}/api/user/history`);
}

export async function addToHistory(id) {
  return fetchWithAuth(`${API}/api/user/history/${id}`, 'PUT');
}

export async function removeFromHistory(id) {
  return fetchWithAuth(`${API}/api/user/history/${id}`, 'DELETE');
}
