import Counter from "./Counter";

const Timer = () => {

  let time = 0;
  let timerIntervalId;

  const startTimer = () => {
    if(timerIntervalId) return;
    const timeElement = document.querySelector('.time-container');

    timerIntervalId = setInterval(() => {
      timeElement.innerText = "Time "+ ++time
    }, 1000);
  }

  const stopTimer = () => {
    if(timerIntervalId){
      clearInterval(timerIntervalId);
      timerIntervalId = undefined;
    }
  }
  
  const resetTimer = () => {
    const timeElement = document.querySelector('.time-container');
    
    if(timerIntervalId){
      clearInterval(timerIntervalId);
      timerIntervalId = undefined;
    }
    time = 0;
    timeElement.innerText = "Time "+ time;
  }

  return <div>
    <span className="time-container">Time {time}</span>
    <div className="btn-container">
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  </div>


}

export default Timer;