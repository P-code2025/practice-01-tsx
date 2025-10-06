import { ReactNode } from "react";
import StudentCard from "./StudentCard";

export interface Student {
  id: number;
  name: string;
  age: number;
  class: string;
}

interface Bai04Props {
  children: ReactNode;
}

export default function Bai04(props: Bai04Props) {
  const data: Student[] = [
    { id: 1, name: "Nguyễn Văn A", age: 20, class: "K65" },
    { id: 2, name: "Trần Thị B", age: 21, class: "K64" },
    { id: 3, name: "Nguyễn Thị Ngọc Hà", age: 18, class: "K38" },
    { id: 4, name: "Nguyễn Thị Bích Ngọc", age: 18, class: "K38" },
  ];

  return (
    <div style={{ marginLeft: 20 }}>
      {props.children}
      {data.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}
