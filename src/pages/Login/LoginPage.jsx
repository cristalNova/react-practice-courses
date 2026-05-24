import {useState} from 'react';
import {loginService} from "../../services/authService.js";
import {useNavigate} from "react-router-dom";
import {useAuthContext} from "../../hooks/useAuthContext";

const LoginPage = () => {
    const[username,setUsername] = useState('');
    const[password,setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuthContext();


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await loginService(username, password);
            if (response.success) {
                login(response);
                navigate('/courses');
            } else {
                setError('Credenciales inválidas');
            }
        } catch {
            setError('Error durante el inicio de sesión');
        }
    };

    return(
        <>
            <form onSubmit={handleSubmit}>
                <h3>Log in</h3>
                {error && <p>{error}</p>}
                <label htmlFor="email">Username</label>
                <br/>
                <input
                    id="email"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                <br/>
                <label htmlFor="password">Password</label>
                <br/>
                <input
                    id="password"
                    value={password}
                    onChange={(e)=> setPassword(e.target.value)}
                    required
                />
                <br/>
                <br/>
                <button type="submmit">Log in</button>
            </form>
        </>
    )
}

export default LoginPage;