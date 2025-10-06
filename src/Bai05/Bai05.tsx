import { useState, useEffect, ReactNode } from "react";
import Clock from "./Clock";

interface Bai05Props {
  children: ReactNode;
}
export default function Bai05({ children }: Bai05Props) {
  const [showtime, setShowTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setShowTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);
  return (
    <div
      style={{
        marginLeft: 20,
      }}
    >
      {children}

      <Clock time={showtime}></Clock>
    </div>
  );
}
