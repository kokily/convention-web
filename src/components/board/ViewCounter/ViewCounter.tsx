"use client";

import { useEffect } from "react";

/** 게시글을 열면 조회수 +1 (같은 브라우저 탭에서는 한 번만) */
export default function ViewCounter({ id }: { id: number }) {
  useEffect(() => {
    const key = `viewed:${id}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");

    fetch(`/api/posts/${id}/view`, { method: "POST", keepalive: true }).catch(
      () => {},
    );
  }, [id]);

  return null;
}
