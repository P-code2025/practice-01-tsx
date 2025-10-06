interface BoxProps {
  color: string;
}

export default function Box({ color }: BoxProps) {
  return (
    <div
      style={{
        height: 200,
        width: 200,
        backgroundColor: color,
        margin: 10,
      }}
    ></div>
  );
}

// import { ReactNode } from "react";

// interface BoxProps {
//   props: ReactNode;
//   color: string;
// }

// export default function Box(props: BoxProps) {
//   return (
//     <div
//       style={{
//         height: 200,
//         width: 200,
//         backgroundColor: props.color,
//         margin: 10,
//       }}
//     ></div>
//   );
// }
