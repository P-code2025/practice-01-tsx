import "./Clock.css";
interface ColokProps {
  time: Date;
}
export default function Clock({ time }: ColokProps) {
  const formattedTime = time.toLocaleTimeString();
  return (
    <div>
      <h2 className="clock">{formattedTime}</h2>
    </div>
  );
}
