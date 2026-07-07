import { useState } from "react";
import Home from "./components/Home";
import Chat from "./components/Chat";

function App() {

  const [isJoined, setIsJoined] = useState(false);

  return (
    <>
      {
        isJoined
          ? <Chat />
          : <Home setIsJoined={setIsJoined} />
      }
    </>
  );
}

export default App;