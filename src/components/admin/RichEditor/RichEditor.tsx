"use client";

import { useRef, useState } from "react";
import Image from "@tiptap/extension-image";
import { TextSelection } from "@tiptap/pm/state";
import type { EditorView } from "@tiptap/pm/view";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { createImageUpload } from "@/app/admin/upload-actions";
import { putFile } from "@/lib/storage/upload";
import styles from "./RichEditor.module.scss";

type Props = {
  initialHtml: string;
  onChange: (html: string) => void;
  onBusyChange: (busy: boolean) => void; // 이미지 업로드 중이면 저장 막기
};

const imageFiles = (list?: FileList | null) =>
  Array.from(list ?? []).filter((file) => file.type.startsWith("image/"));

/** 게시글 본문 에디터. 이미지는 버튼·붙여넣기·끌어놓기로 넣음 */
export default function RichEditor({
  initialHtml,
  onChange,
  onBusyChange,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const insertImages = async (view: EditorView, files: File[]) => {
    setError("");
    setUploading(true);
    onBusyChange(true);

    try {
      for (const file of files) {
        const result = await createImageUpload(file.type, file.size);
        if (!result.ok) {
          setError(result.error);
          continue;
        }

        await putFile(result.uploadUrl, file, file.type);
        const node = view.state.schema.nodes.image.create({
          src: result.publicUrl,
          alt: "",
        });
        view.dispatch(view.state.tr.replaceSelectionWith(node));
      }
    } catch {
      setError("이미지 업로드에 실패했습니다.");
    } finally {
      setUploading(false);
      onBusyChange(false);
    }
  };

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        link: { openOnClick: false, defaultProtocol: "https" },
      }),
      Image,
    ],
    content: initialHtml,
    immediatelyRender: false,
    editorProps: {
      attributes: { class: styles.content },
      handleDrop: (view, event, _slice, moved) => {
        if (moved || !event.dataTransfer?.files.length) return false;
        event.preventDefault();

        const files = imageFiles(event.dataTransfer.files);
        if (files.length === 0) {
          setError(
            "본문에는 이미지만 넣을 수 있습니다. 문서는 첨부파일로 올려 주세요.",
          );
          return true;
        }

        const dropped = view.posAtCoords({
          left: event.clientX,
          top: event.clientY,
        });
        if (dropped) {
          const selection = TextSelection.near(
            view.state.doc.resolve(dropped.pos),
          );
          view.dispatch(view.state.tr.setSelection(selection));
        }
        insertImages(view, files);
        return true;
      },
      handlePaste: (view, event) => {
        const files = imageFiles(event.clipboardData?.files);
        if (files.length === 0) return false;

        event.preventDefault();
        insertImages(view, files);
        return true;
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  // 툴바 버튼의 "켜짐" 표시
  const active = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive("bold") ?? false,
      italic: editor?.isActive("italic") ?? false,
      underline: editor?.isActive("underline") ?? false,
      h2: editor?.isActive("heading", { level: 2 }) ?? false,
      h3: editor?.isActive("heading", { level: 3 }) ?? false,
      bullet: editor?.isActive("bulletList") ?? false,
      ordered: editor?.isActive("orderedList") ?? false,
      quote: editor?.isActive("blockquote") ?? false,
      link: editor?.isActive("link") ?? false,
    }),
  });

  const toggleLink = () => {
    if (!editor) return;
    if (editor.isActive("link")) {
      editor.chain().focus().unsetLink().run();
      return;
    }
    const url = window.prompt("연결할 주소를 입력하세요", "https://");
    if (!url || url === "https://") return;
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const buttons = [
    {
      label: "B",
      title: "굵게",
      on: active?.bold,
      run: () => editor?.chain().focus().toggleBold().run(),
    },
    {
      label: "I",
      title: "기울임",
      on: active?.italic,
      run: () => editor?.chain().focus().toggleItalic().run(),
    },
    {
      label: "U",
      title: "밑줄",
      on: active?.underline,
      run: () => editor?.chain().focus().toggleUnderline().run(),
    },
    {
      label: "제목",
      title: "큰 제목",
      on: active?.h2,
      run: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "소제목",
      title: "작은 제목",
      on: active?.h3,
      run: () => editor?.chain().focus().toggleHeading({ level: 3 }).run(),
    },
    {
      label: "• 목록",
      title: "글머리 목록",
      on: active?.bullet,
      run: () => editor?.chain().focus().toggleBulletList().run(),
    },
    {
      label: "1. 목록",
      title: "번호 목록",
      on: active?.ordered,
      run: () => editor?.chain().focus().toggleOrderedList().run(),
    },
    {
      label: "인용",
      title: "인용 상자",
      on: active?.quote,
      run: () => editor?.chain().focus().toggleBlockquote().run(),
    },
    {
      label: "구분선",
      title: "가로선",
      on: false,
      run: () => editor?.chain().focus().setHorizontalRule().run(),
    },
    {
      label: "링크",
      title: "링크 걸기/해제",
      on: active?.link,
      run: toggleLink,
    },
  ];

  return (
    <div className={styles.editor}>
      <div className={styles.toolbar}>
        {buttons.map((b) => (
          <button
            key={b.label}
            type="button"
            title={b.title}
            onClick={b.run}
            className={b.on ? styles.on : undefined}
          >
            {b.label}
          </button>
        ))}
        <button
          type="button"
          title="이미지 넣기"
          onClick={() => inputRef.current?.click()}
        >
          이미지
        </button>
        {uploading && <span className={styles.status}>이미지 올리는 중…</span>}
        {error && <span className={styles.error}>{error}</span>}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        multiple
        hidden
        onChange={(e) => {
          const files = imageFiles(e.target.files);
          e.target.value = "";
          if (editor && files.length > 0) insertImages(editor.view, files);
        }}
      />

      <EditorContent editor={editor} />
    </div>
  );
}
