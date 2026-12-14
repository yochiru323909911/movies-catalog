import { useAuth } from "./auth";
import { useState } from "react";

const Login = () => {
  const { login } = useAuth();
  const [name, setName] = useState("");

  return (
    <div>  
        <input type="text" placeholder="Username" value={name} onChange={(e) => setName(e.target.value)} />
        <button onClick={() => { login(name); }}>Login</button>
    </div>
    );
}

export default Login;