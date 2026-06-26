function NoCustomer({ texte }) {
  const lien =
    "https://cdni.iconscout.com/illustration/premium/thumb/no-data-found-illustration-download-in-svg-png-gif-file-formats--missing-error-business-pack-illustrations-8019228.png?f=webp";
  return (
    <div
      style={{
        display: "flex",
        height: "20rem",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <img src={lien} height={100} alt="attenteImage" />
        </div>

        <p
          style={{
            padding: "0px",
            textAlign: "center",
            margin: "0",
            fontSize: "15px",
            fontWeight: "bolder",
          }}
        >
          {texte}
        </p>
      </div>
    </div>
  );
}

export default NoCustomer;
