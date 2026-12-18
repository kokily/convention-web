import type { Membership } from "@/config/types";
import styles from "./MemberCards.module.scss";

export default function MemberCards({ members }: { members: Membership[] }) {
  return (
    <ul className={styles.members}>
      {members.map((member) => (
        <li key={member.grade} className={styles.member}>
          <p className={styles.en}>{member.en}</p>
          <h3 className={styles.title}>{member.grade}</h3>
          <ul className={styles.list}>
            {member.items.map((item) => (
              <li key={item.text}>
                {item.text}
                {item.sub && (
                  <ul className={styles.sub}>
                    {item.sub.map((sub) => (
                      <li key={sub}>{sub}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
