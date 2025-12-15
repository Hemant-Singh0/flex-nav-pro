import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  reset,
  selectCount,
  selectMessage,
} from "../../store/Slice/counterSlice";
import Button from "../../components/Button";

const Services = () => {
  const count = useSelector(selectCount);
  const message = useSelector(selectMessage);
  const dispatch = useDispatch();

  return (
    <div className="services-container">
      <h1>Our Services Counter</h1>

      <div className="counter-card">
        <h2 className="counter-value">{count}</h2>

        {message && <p className="error-text">{message}</p>}

        <div className="counter-buttons">
          <Button text="+" variant="primary" onClick={() => dispatch(increment())} />
          <Button text="-" variant="secondary" onClick={() => dispatch(decrement())} />
          <Button text="Reset" variant="outline" onClick={() => dispatch(reset())} />
        </div>
      </div>
    </div>
  );
};

export default Services;
