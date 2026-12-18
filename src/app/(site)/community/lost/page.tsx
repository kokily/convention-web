import type { Metadata } from "next";
import LostTable from "../../../../components/lost/LostTable/LostTable";
import Notes from "@/components/sub/Notes/Notes";
import Section from "@/components/sub/Section/Section";
import SubHeader from "@/components/sub/SubHeader/SubHeader";
import { LOST_INFO, LOST_NOTES } from "@/config/lost";
import { getLostItems } from "@/lib/lost/query";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "유실물 종합 안내",
  description:
    "국방컨벤션에서 습득한 유실물의 보관 현황과 보관장소, 연락처를 안내합니다.",
  alternates: { canonical: "/community/lost" },
};

export default async function LostPage() {
  const items = await getLostItems();

  return (
    <main>
      <SubHeader section="community" current="/community/lost" />

      <div className={styles.inner}>
        <Section title="유실물 보관 현황">
          <dl className={styles.info}>
            {LOST_INFO.map((info) => (
              <div key={info.label}>
                <dt>{info.label}</dt>
                <dd>{info.value}</dd>
              </div>
            ))}
          </dl>

          <LostTable items={items} />
          <Notes items={LOST_NOTES} />
        </Section>
      </div>
    </main>
  );
}
