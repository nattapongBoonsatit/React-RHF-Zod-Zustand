import { useCounterStore } from "../store/counterStore";

const CounterDec = () => {
    const { count, decrease, reset } = useCounterStore();

    return (
        <div className="counter-section">
            <h2>Counter -</h2>
            <p>{count}</p>
            <div className="button-group">
                <button onClick={decrease}>
                    Decrease
                </button>
                <button onClick={reset}>
                    Reset
                </button>
            </div>
        </div>
    );
}

export default CounterDec;

