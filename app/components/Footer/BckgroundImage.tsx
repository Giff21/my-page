export default function BckgroundImage() {
  const backgroundImageStyle = {
    backgroundImage: "url(../../public/M1128-Stryker.jpg)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    color: "white",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  return (
    <div style={backgroundImageStyle}>
      <h2>Adding Background image Using Inline CSS</h2>
      <h3>Welcome to GeeksForGeeks</h3>
    </div>
  );
}
