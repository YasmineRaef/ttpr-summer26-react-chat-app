import "./App.css";
import { faker } from "@faker-js/faker";
import { name1 } from "./components/Message";
import { useState } from "react";
import Message from "./components/Message";

const imagePath = faker.image.url();
const name2 = faker.person.fullName();

const App = () => {
  const [messages, setMessages] = useState([]);
  const [replyMessages, setReplyMessages] = useState([]);

  return (
    <>
      <div className="header">
        <p className="titleNames">
          {name1} & {name2}
        </p>
        <img src={imagePath} className="image" />
      </div>
      {messages.map((message, index) => (
        // @ts-expect-error
        <Message key={index} text={message.text} time={message.time} />
      ))}
      {replyMessages.map((reply, index) => (
        <div className="alignEnd">
          <p>{name2}</p>
          <p className="reply">{reply}</p>
        </div>
      ))}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          //Determine what the new message is
          const new_message = event.target.incoming_text.value;
          const newMessage = {
            text: new_message,
            time: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
          //Add the new message to the message state
          // @ts-expect-error
          setMessages([...messages, newMessage]);
          let replyText = "";
          if (new_message == "hello") {
            replyText = "Hey, how's everything?";
          } else if (new_message == "Good, and you?") {
            replyText = "Fine, how is college?";
          } else {
            replyText = "Stay tuned!";
          }
          // @ts-expect-error
          setReplyMessages([...replyMessages, replyText]);
          //note: this is not the best practice but it is working
          // @ts-expect-error
          document.getElementById("incoming_text").value = "";
        }}
      >
        <div>
          <input type="text" name="incoming_text" id="incoming_text" />
          <button type="submit">Send</button>
        </div>
      </form>
    </>
  );
};
export default App;
