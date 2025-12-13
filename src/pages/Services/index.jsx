import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset, selectCount } from "../../store/Slice/counterSlice";
import Button from "../../components/Button";

const Services = () => {
  const count = useSelector(selectCount);
  const dispatch = useDispatch();

  return (
    <div className="services-container">
      <h1>Our Services Counter</h1>
      <p>Track your service usage or tasks with our simple counter.</p>

      <div className="counter-card">
        <h2 className="counter-value">{count}</h2>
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
