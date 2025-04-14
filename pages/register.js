import { useState } from "react";
import { useRouter } from "next/router";
import { registerUser } from "@/lib/authenticate";
import { Alert } from "react-bootstrap";

export default function Register() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!userName || !password || !password2) {
      setErrorMessage("All fields are required.");
      return;
    }

    if (password !== password2) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      const success = await registerUser(userName, password, password2);
      if (success) {
        router.push("/login");
      } else {
        setErrorMessage("Registration failed.");
      }
    } catch (err) {
      setErrorMessage(err.message || "Something went wrong.");
    }
  };

  return (
    <div className="container mt-5">
      <h1>Register</h1>
      <p>Create a new account:</p>

      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

      <form onSubmit={handleRegister}>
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
          className="form-control mb-2"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm Password"
          className="form-control mb-3"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}
