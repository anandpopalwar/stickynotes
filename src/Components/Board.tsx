import { useEffect, useRef, useState } from "react";
import "./Board.scss";
import Note from "./Note";

type NoteType = {
  id: number;
  title: string;
  content: string;
  x: number;
  y: number;
};

type NotesMap = Record<number, NoteType>;

const Board = () => {
  const [notes, setNotes] = useState<NotesMap>({
    1: {
      id: 1,
      title: "first Note",
      content: "date tommorow",
      x: 100,
      y: 100,
    },
    2: {
      id: 2,
      title: "morning jogging",
      content: "ballpark at 7:30 am",
      x: 300,
      y: 180,
    },
  });

  // Track dragging state
  const draggingId = useRef<number | null>(null);
  const start = useRef({ x: 0, y: 0 });

  const handleMouseDown = (id: number, e: React.MouseEvent) => {
    draggingId.current = id;
    start.current = { x: e.clientX, y: e.clientY };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (draggingId.current === null) return;

    console.log("clientX ", e.clientX);
    console.log("start.current.x ", start.current.x);

    // clientX => current cursor position data
    // start => starting box postion data

    // dx = current cursor position data - starting box postion data
    // consider that mouse is moving left to right on x axis
    // so dx = 101-100 // 1
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;

    start.current = { x: e.clientX, y: e.clientY };

    setNotes((prev) => {
      const id = draggingId.current!;
      return {
        ...prev,
        [id]: {
          ...prev[id],
          x: prev[id].x + dx,
          y: prev[id].y + dy,
          // x: prev[id].x + dx,
          // y: prev[id].y + dy,
        },
      };
    });
  };

  const handleMouseUp = () => {
    draggingId.current = null;
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  return (
    <>
      {Object.values(notes).map((note) => (
        <Note key={note.id} data={note} onMouseDown={handleMouseDown} />
      ))}
    </>
  );
};

export default Board;
