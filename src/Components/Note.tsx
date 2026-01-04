import type React from "react";
import "./Note.scss";
import Scrollbar from "../globalcomponents/Scrollbar";
import AutoGrowTextarea from "../globalcomponents/AutoGrowTextArea";
interface NotepropsData {
  id: number;
  title: string;
  content: string;
  x: number;
  y: number;
  // z: number;
}

interface Noteprops {
  data: NotepropsData;
  // onMouseDown: React.MouseEventHandler<HTMLDivElement>;
  onMouseDown: (id: number, e: React.MouseEvent) => void;
  onContentChange: (id: number, value: string, type: string) => void;
  // onMouseMove: React.MouseEventHandler<HTMLDivElement>;
  // onMouseOver: React.MouseEventHandler<HTMLDivElement>;
  // onMouseUp: React.MouseEventHandler<HTMLDivElement>;
  key?: number;
}

const Note = ({
  data,
  onMouseDown,
  onContentChange,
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
        // zIndex: data.z,
      }}
      // onMouseDown={onMouseDown}
      // onMouseMove={onMouseMove}
      // onMouseOver={onMouseOver}
      // onMouseUp={onMouseUp}
      onDoubleClick={(e) => {
        e.stopPropagation();
      }}
    >
      <div className="header" onMouseDown={(e) => onMouseDown(data.id, e)}>
        <AutoGrowTextarea
          title="content"
          value={data?.title ?? ""}
          maxLength={100}
          onChange={(value) => onContentChange(data.id, value, "title")}
        />

        {/* {data?.title.length} */}
      </div>
      <div className="content">
        <Scrollbar>
          <textarea
            title="content"
            value={data?.content}
            onChange={(e) =>
              onContentChange(data.id, e.target.value, "content")
            }
          />
        </Scrollbar>
      </div>
    </div>
  );
};

export default Note;
