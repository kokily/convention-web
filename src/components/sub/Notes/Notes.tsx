import type { Note } from "@/config/types";
import styles from "./Notes.module.scss";

export default function Notes({ items }: { items: Note[] }) {
  return (
    <ul className={styles.notes}>
      {items.map((note) => (
        <li key={note.text}>
          {note.highlight ? <strong>{note.text}</strong> : note.text}
        </li>
      ))}
    </ul>
  );
}
