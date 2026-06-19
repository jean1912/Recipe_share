import { useState } from "react";
import { authenticate } from "../services/UserService"; 
import { setToken } from "../utility/Utility"; 
import { useNavigate } from "react-router-dom";
import backRound from "../assets/back.jpg";
import { Form, Button } from "react-bootstrap";

const Login = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        username: '',
        password: ''
    });

    const handleChange = (event) => {
        setUser({ ...user, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            if (user.username === '' || user.password === '') {
                alert('Username/password cannot be empty.');
                return;
            }
            const response = await authenticate(user.username, user.password);
            const data = response?.data;
            setToken(data?.access_token);

            if (data?.user) {
                alert('You are logged in.');
                //localStorage.setItem('isLoggedIn', 'true'); 
                 
                navigate("/home"); 
            } else {
                alert('Incorrect username or password.');
            }
        } catch (e) {
            alert('Incorrect username or password.');
        }
    };
   
    return (
        <div 
            className="d-flex flex-column align-items-center justify-content-center text-center"
            style={{
                minHeight: "100vh",
                width: "100%",
                backgroundImage: `url(${backRound})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                padding: "20px"
            }}
        >
            <div 
                className="p-4 rounded" 
                style={{ 
                    width: "100%", 
                    maxWidth: "400px", 
                    backgroundColor: "rgba(255, 255, 255, 0.8)", 
                    backdropFilter: "blur(10px)"
                }}
            >
                <h2 style={{ fontWeight: "bold", color: "#333", marginBottom: "20px" }}>Welcome Back!</h2>

                <Form onSubmit={handleSubmit}>  
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label style={{ fontWeight: "500" }}>Email Address</Form.Label>
                        <Form.Control 
                            type="text" 
                            name="username"  
                            value={user.username}  
                            onChange={handleChange}  
                            placeholder="Enter your email" 
                            style={{ borderRadius: "8px" }} 
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label style={{ fontWeight: "500" }}>Password</Form.Label>
                        <Form.Control 
                            type="password" 
                            name="password"   
                            value={user.password}  
                            onChange={handleChange}  
                            placeholder="Enter your password" 
                            style={{ borderRadius: "8px" }} 
                        />
                    </Form.Group>

                    <Button 
                        variant="primary" 
                        type="submit" 
                        style={{ 
                            backgroundColor: '#4CAF50', 
                            borderColor: '#4CAF50', 
                            borderRadius: "8px",
                            width: "100%",
                            padding: "10px",
                            fontSize: "16px"
                        }}
                    >
                        Sign In
                    </Button>
                </Form>
            </div>
        </div>
    );
};

export default Login;
