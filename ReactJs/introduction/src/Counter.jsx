

const Counter = () => {

  let count = 0;

  const handleIncrement = () => {
    document.querySelector('.count-display span').innerText = ++count;
  }
  const handleDecrement = () => {
    document.querySelector(".count-display span").innerText = --count;
  };
  const handleReset = () => {
    count = 0;
    document.querySelector('.count-display span').innerText = count;
  }



  return (
    <>
      <h1>Counter</h1>
      <div className="count-display">
        <span>{count}</span>
      </div>
      <div className="btn-container">
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleDecrement}>Decrement</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </>
  );

}


export default Counter;