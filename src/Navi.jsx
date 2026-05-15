import { useNavigate } from "react-router-dom";

function Navi() {
    const navigate = useNavigate();

const handleLogin = () => {
        navigate("/dashboard");
    };
    return <button onClick={handleLogin}>Login</button>
}

export default Navi;