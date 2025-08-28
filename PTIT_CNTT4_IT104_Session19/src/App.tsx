import RenderCounter from "./component/PTIT_CNTT4_IT104_Session19_Bai03/counter"
import Ex04 from "./component/PTIT_CNTT4_IT104_Session19_Bai04/Ex04"
import RandomQuote from "./component/PTIT_CNTT4_IT104_Session19_Bai05/RandomQuote";
import KeyTracker from "./component/PTIT_CNTT4_IT104_Session19_Bai06/KeyTracker";

function App() {
  return (
    <div className="App">
      <RenderCounter />
      <Ex04 />
      <RandomQuote></RandomQuote>
      <KeyTracker></KeyTracker>
    </div>
  );
}


export default App