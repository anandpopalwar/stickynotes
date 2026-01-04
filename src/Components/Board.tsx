import { useEffect, useRef, useState } from "react";
import "./Board.scss";
import Note from "./Note";

type NoteType = {
  id: number;
  title: string;
  content: string;
  x: number;
  y: number;
  // z: number;
};

type NotesMap = Record<number, NoteType>;

const Board = () => {
  const [notes, setNotes] = useState<NotesMap>({
    1: {
      id: 1,
      title: "first note",
      content: "date tommorow",
      x: 100,
      y: 100,
      // z: 0,
    },
    2: {
      id: 2,
      title: "morning jogging",
      content: "ballpark at 7:30 am",
      x: 300,
      y: 180,
      // z: 0,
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

    console.log("clientX : ", e.clientX, "clientY : ", e.clientY);
    // console.log("start.current.x ", start.current.x);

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
          z: 2,
        },
      };
    });
  };

  const handleMouseUp = () => {
    draggingId.current = null;
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  const onContentChange = (id: number, value: string, type: string) => {
    setNotes((prev) => {
      return {
        ...prev,
        [id]: {
          ...prev[id],
          [type]: value,
        },
      };
    });
  };
  const addItem = (e: MouseEvent) => {
    let root = document.getElementById("root")?.getBoundingClientRect();
    console.log(root);

    let id: any = new Date().getTime();
    if (!root) return;

    console.log({ x: e.clientX, y: e.clientY });

    const x = e.clientX - root?.left;
    const y = e.clientY - root?.top; // console.log({ x: e.screenX, y: e.screenY });

    let item = {
      id,
      title: "",
      content: "",
      x,
      y,
      // z: 2,
    };

    // let _notes = { ...notes };
    // Object.keys(_notes).forEach((key: any) => {
    //   _notes[key]["z"] = 1;
    // });

    // _notes[id] = { ...item };
    setNotes((p) => ({
      ...p,

      [id]: { ...item },
    }));
  };

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    document.addEventListener("dblclick", addItem, { signal });

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <>
      {console.log(notes)}
      {Object.values(notes).map((note) => (
        <Note
          key={note.id}
          data={note}
          onMouseDown={handleMouseDown}
          onContentChange={onContentChange}
        />
      ))}
    </>
  );
};

export default Board;
