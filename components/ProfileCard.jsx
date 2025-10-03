import styles from "./ProfileCard.module.css";

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <h3>JM Traspe</h3>
      <p>Age: 22</p>
      <p>Hi, leave now.</p>
    </div>
  );
}