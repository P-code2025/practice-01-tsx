import { useState, ReactNode } from "react";
import "./ColorChange.css";
import Box from "./Box";

type ColorChangeProps = {
  children: ReactNode;
};
export default function ColorChange({ children }: ColorChangeProps) {
  const [color, setColor] = useState("");
  return (
    <div
      style={{
        marginLeft: 20,
      }}
    >
      {children}
      {/* prettier-ignore */}
      <div >
        <button className="button button-red" onClick={() => {setColor("red")}}>red</button>
        <button className="button button-green"  onClick={() => {setColor("green")}} >green</button>
        <button className="button button-blue" onClick={() => {setColor("blue")}}>blue</button>
        <button className="button button-yellow" onClick={() => {setColor("yellow")}} >yellow</button>
      </div>

      <Box color={color} />
    </div>
  );
}
