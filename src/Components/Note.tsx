import type React from "react";
import "./Note.scss";
interface NotepropsData {
  id: number;
  title: string;
  content: string;
  x: number;
  y: number;
}

interface Noteprops {
  data: NotepropsData;
  // onMouseDown: React.MouseEventHandler<HTMLDivElement>;
  onMouseDown: (id: number, e: React.MouseEvent) => void;
  // onMouseMove: React.MouseEventHandler<HTMLDivElement>;
  // onMouseOver: React.MouseEventHandler<HTMLDivElement>;
  // onMouseUp: React.MouseEventHandler<HTMLDivElement>;
  key?: number;
}

const Note = ({
  data,
  onMouseDown,
}: // onMouseMove,
// onMouseOver,
// onMouseUp,
Noteprops) => {
  return (
    <div
      className="card"
      id={String(data.id)}
      style={{
        transform: `translateX(${data.x + "px"}) translateY(${data.y + "px"})`,
        // top: data.y + "px",
        // left: data.x + "px",
      }}
      // onMouseDown={onMouseDown}
      // onMouseMove={onMouseMove}
      // onMouseOver={onMouseOver}
      // onMouseUp={onMouseUp}
    >
      <div className="header" onMouseDown={(e) => onMouseDown(data.id, e)}>
        {data?.title}
      </div>
      <div className="content">{data?.content}</div>
    </div>
  );
};

export default Note;
