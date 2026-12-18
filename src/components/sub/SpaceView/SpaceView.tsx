import type { Space } from "@/config/spaces";
import Gallery from "@/components/sub/Gallery/Gallery";
import styles from "./SpaceView.module.scss";

export default function SpaceView({ space }: { space: Space }) {
  return (
    <div className={styles.inner}>
      <div className={styles.head}>
        <p className={styles.en}>{space.en}</p>
        <h2 className={styles.name}>{space.name}</h2>
        {space.facilities && (
          <p className={styles.facilities}>
            <span>부대시설</span>
            {space.facilities}
          </p>
        )}
      </div>

      <Gallery images={space.images} />
    </div>
  );
}
