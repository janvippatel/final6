// // import { useState } from "react";
// // import { useAtom } from "jotai";
// // import { favouritesAtom, searchHistoryAtom } from "@/store";
// // import { getFavourites, getHistory } from "@/lib/userData";
// // import { authenticateUser } from "@/lib/authenticate";
// // import { useRouter } from "next/router";

// // const Login = () => {
// //   const [userName, setUserName] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [errorMessage, setErrorMessage] = useState("");
// //   const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
// //   const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
// //   const router = useRouter();

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     try {
// //       const token = await authenticateUser(userName, password);
// //       if (token) {
// //         // Call updateAtoms after login
// //         await updateAtoms();
// //         router.push("/favourites"); // Redirect to favourites after login
// //       } else {
// //         setErrorMessage("Invalid credentials");
// //       }
// //     } catch (err) {
// //       setErrorMessage("Something went wrong");
// //     }
// //   };

// //   // Function to update atoms with user data
// //   const updateAtoms = async () => {
// //     setFavouritesList(await getFavourites());
// //     setSearchHistory(await getHistory());
// //   };

// //   return (
// //     <div>
// //       <h1>Login</h1>
// //       {errorMessage && <p>{errorMessage}</p>}
// //       <form onSubmit={handleLogin}>
// //         <input
// //           type="text"
// //           placeholder="Username"
// //           value={userName}
// //           onChange={(e) => setUserName(e.target.value)}
// //         />
// //         <input
// //           type="password"
// //           placeholder="Password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //         />
// //         <button type="submit">Login</button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Login;














// // import { useState } from "react";
// // import { useAtom } from "jotai";
// // import { favouritesAtom, searchHistoryAtom } from "@/store";
// // import { getFavourites, getHistory } from "@/lib/userData";
// // import { authenticateUser } from "@/lib/authenticate";
// // import { useRouter } from "next/router";
// // import { Alert } from "react-bootstrap";

// // export default function Login() {
// //   const [userName, setUserName] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [errorMessage, setErrorMessage] = useState(null);
// //   const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
// //   const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
// //   const router = useRouter();

// //   const handleLogin = async (e) => {
// //     e.preventDefault();
// //     setErrorMessage(null);

// //     try {
// //       const success = await authenticateUser(userName, password);
// //       if (success) {
// //         await updateAtoms();
// //         router.push("/favourites");
// //       } else {
// //         setErrorMessage("Invalid username or password.");
// //       }
// //     } catch (err) {
// //       setErrorMessage(err.message || "Something went wrong");
// //     }
// //   };

// //   const updateAtoms = async () => {
// //     const favs = await getFavourites();
// //     const hist = await getHistory();
// //     setFavouritesList(favs);
// //     setSearchHistory(hist);
// //   };

// //   return (
// //     <div className="container mt-5">
// //       <h1>Login</h1>

// //       {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

// //       <form onSubmit={handleLogin}>
// //         <input
// //           type="text"
// //           placeholder="Username"
// //           className="form-control mb-2"
// //           value={userName}
// //           onChange={(e) => setUserName(e.target.value)}
// //           required
// //         />
// //         <input
// //           type="password"
// //           placeholder="Password"
// //           className="form-control mb-3"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //           required
// //         />
// //         <button type="submit" className="btn btn-primary">Login</button>
// //       </form>
// //     </div>
// //   );
// // }













// ///////////////
// import { useState } from "react";
// import { useAtom } from "jotai";
// import { favouritesAtom, searchHistoryAtom } from "@/store";
// import { getFavourites, getHistory } from "@/lib/userData";
// import { authenticateUser, storeToken } from "@/lib/authenticate";
// import { useRouter } from "next/router";
// import { Alert } from "react-bootstrap";

// export default function Login() {
//   const [userName, setUserName] = useState("");
//   const [password, setPassword] = useState("");
//   const [errorMessage, setErrorMessage] = useState(null);
//   const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
//   const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
//   const router = useRouter();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setErrorMessage(null);

//     try {
//       const token = await authenticateUser(userName, password);
//       if (token) {
//         storeToken(token); // ✅ Store token here
//         await updateAtoms();
//         router.push("/favourites").then(() => {
//           router.reload(); // ✅ Refresh to re-evaluate navbar token
//         });
//       } else {
//         setErrorMessage("Invalid username or password.");
//       }
//     } catch (err) {
//       setErrorMessage(err.message || "Something went wrong");
//     }
//   };

//   const updateAtoms = async () => {
//     const favs = await getFavourites();
//     const hist = await getHistory();
//     setFavouritesList(favs);
//     setSearchHistory(hist);
//   };

//   return (
//     <div className="container mt-5">
//       <h1>Login</h1>

//       {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

//       <form onSubmit={handleLogin}>
//         <input
//           type="text"
//           placeholder="Username"
//           className="form-control mb-2"
//           value={userName}
//           onChange={(e) => setUserName(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="form-control mb-3"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit" className="btn btn-primary">Login</button>
//       </form>
//     </div>
//   );
// }








/////////////////////
import { useState } from "react";
import { useAtom } from "jotai";
import { favouritesAtom, searchHistoryAtom } from "@/store";
import { getFavourites, getHistory } from "@/lib/userData";
import { authenticateUser, storeToken } from "@/lib/authenticate";
import { useRouter } from "next/router";
import { Alert } from "react-bootstrap";

export default function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    try {
      const token = await authenticateUser(userName, password); 
      if (token) {
        storeToken(token);                        
        await updateAtoms();                      
        router.push("/favourites").then(() => {
          router.reload();                        
        });
      } else {
        setErrorMessage("Invalid username or password.");
      }
    } catch (err) {
      setErrorMessage(err.message || "Something went wrong");
    }
  };

  const updateAtoms = async () => {
    const favs = await getFavourites();
    const hist = await getHistory();
    setFavouritesList(favs);
    setSearchHistory(hist);
  };

  return (
    <div className="container mt-5">
      <h1>Login</h1>

      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          className="form-control mb-2"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
