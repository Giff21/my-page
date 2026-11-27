export default function BckgroundImage(
  imagebck: { src: string; alt: string },
  h2txt: string,
) {
  const backgroundImageStyle = {
    backgroundImage: `url("${imagebck.src}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "50vh",
    width: "50vw",
    color: "white",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    opacity: 0.45,
  };

  return (
    <div style={backgroundImageStyle}>
      <h2>{h2txt}</h2>
    </div>
  );
}
