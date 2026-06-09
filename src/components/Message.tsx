import { faker } from "@faker-js/faker";
// @ts-expect-error
const Message = ({ text, time }) => {
  return (
    <>
      <p className="name">{name1}</p>
      <p className="message">{text}</p>&nbsp;
      <p className="timeStamp">{time}</p>
    </>
  );
};

export default Message;
export const name1 = faker.person.fullName();
