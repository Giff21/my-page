export default function BckgroundImage(imagebck: { src: string; alt: string }) {
  const backgroundImageStyle = {
    backgroundImage: `url("${imagebck.src}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "50vh",
    width: "200%",
    color: "white",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    opacity: 0.8,
  };

  return (
    <div style={backgroundImageStyle}>
      <h2 className="text-3xl font-bold text-center sm:text-left text-align-top">
        Adding Background image Using Inline CSS
      </h2>
    </div>
  );
}
