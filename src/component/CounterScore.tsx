import { useCounterStore } from "../store/counterStore";

const CounterScore = () => {
    const { count } = useCounterStore();

    return (
        <div className="counter-score">
            <h1>Total Score: {count}</h1>
        </div>
    );
}

export default CounterScore;