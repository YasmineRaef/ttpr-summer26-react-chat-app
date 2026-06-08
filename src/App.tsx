import { useState } from "react";

const Message = ({ text }) => {
  return (
    <>
      <p>{text}</p>
    </>
  );
};

const App = () => {
  // const messages = ["Argentina", "Bolivia", "Cambodia"];
  const [messages, setMessages] = useState([]);
  return (
    <>
      <h1>Chat Room</h1>
      <h2>Talk with your friends here, And have fun!</h2>
      {
        //JS code
        messages.map((message) => (
          <Message text={message} />
        ))
      }

      <div className="sectioner">
        <input type="text" />
        <button>Send</button>
      </div>
    </>
  );
};
export default App;
