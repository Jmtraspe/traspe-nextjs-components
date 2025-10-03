export default function Header() {
  return (
    <header style={{ textAlign: "center", marginBottom: "2rem" }}>
      <h1>My Profile</h1>
      <h2>JM Traspe</h2>
      <img
        src="https://picsum.photos/150"
        alt="Profile"
        style={{ borderRadius: "50%", marginTop: "1rem" }}
      />
    </header>
  );
}