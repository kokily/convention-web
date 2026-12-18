"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";
import styles from "./LoginForm.module.scss";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <form action={action} className={styles.form}>
      <label className={styles.field}>
        <span>아이디</span>
        <input
          name="username"
          autoComplete="username"
          defaultValue={state?.username}
          required
        />
      </label>
      <label className={styles.field}>
        <span>비밀번호</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </label>
      {state?.error && (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      )}
      <button type="submit" className={styles.submit} disabled={pending}>
        {pending ? "확인 중…" : "로그인"}
      </button>
    </form>
  );
}
