import jwtDecode from 'jwt-decode';


export function storeToken(token) {
  localStorage.setItem('access_token', token);
}

export function getToken() {
  if (typeof window !== 'undefined') {
    try {
      return localStorage.getItem('access_token');
    } catch (err) {
      return null;
    }
  }
  return null;
}

//

export function removeToken() {
  localStorage.removeItem('access_token');
}

export function readToken() {
    try {
      const token = getToken();
      return token ? jwtDecode(token) : null;
    } catch (err) {
      return null;
    }
  }

export function isAuthenticated() {
    const token = readToken();
    return token ? true : false;
}


export async function authenticateUser(user, password) {
  console.log("🔑 Attempting login...");

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/login`, {
    method: 'POST',
    body: JSON.stringify({ userName: user, password }),
    headers: { 'Content-Type': 'application/json' },
  });
  

  const data = await res.json();

  console.log("📦 API Response:", data);
  console.log("📥 JWT Token received:", data.token);

  if (res.status === 200 && data.token) {
    storeToken(data.token);
    console.log("✅ Stored token in localStorage");
    return data.token;
  } else {
    console.log("❌ Login failed or token missing");
    throw new Error(data.message);
  }
}

//
export async function registerUser(user, password, password2) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userName: user, password, password2 }),
  });

  const data = await res.json();
  console.log('Register Response:', data); 

  if (res.status === 200) {
    return true;
  } else {
    console.error('Registration error:', data.message); 
    throw new Error(data.message); 
  }

  //
}
