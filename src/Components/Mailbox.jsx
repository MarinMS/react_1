export default function Mailbox({ username, messages }) {
  return (
    <>
      <p>Hello {username}</p>
      {messages.lenght > 0 && <p>Ypu have {messages.lenght} unread messages</p>}
    </>
  );
}
