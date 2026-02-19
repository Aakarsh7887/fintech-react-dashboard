export default function Toast({ message }) {
  if (!message) return null;
  return <div className="card">{message}</div>;
}
