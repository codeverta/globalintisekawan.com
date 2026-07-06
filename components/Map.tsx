export default function DynamicMap() {
  return (
    <div>
      <div id="google-map">
        <iframe
          src="https://www.google.com/maps?q=Gg.%20Melati%20II%20No.6%2C%20Bedreg%20Maguwoharjo&output=embed"
          width="100%"
          height="100%"
          frameBorder={0}
          style={{ border: 0 }}
          allowFullScreen={true}
          aria-hidden="false"
          tabIndex={0}
          className="h-screen"
        ></iframe>
      </div>
    </div>
  );
}
