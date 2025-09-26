import { Counter as CounterFromUtils, Timer } from "./Utilities";

import Counter from "./Counter"


function App() {

  return (
    <>
      <div className="main-container">
        <Counter/>
        <CounterFromUtils/>
      </div>
    </>
  );
  
}

export default App;
