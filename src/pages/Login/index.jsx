import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../store/Slice/authSlice";
import { fakeLogin } from "../../utils/authHelper";
import Button from "../../components/Button";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    const result = fakeLogin(email, password);

    if (result) {
      dispatch(loginSuccess(result));
      navigate("/");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p>Please login to your dashboard</p>

        <div className="input-group">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <small className="password-hint">
          Hint: password = <b>email name + @ + 123</b> (example: user@123)
        </small>

        <Button text="Login" variant="primary" onClick={handleLogin} />
      </div>
    </div>
  );
};

export default Login;
