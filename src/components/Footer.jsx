import "./Footer.css";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2>✈ SkyScanner</h2>

        <p>
          Search, compare and book flights with ease.
        </p>

        <div className="footer-links">
          <a href="/">Flights</a>
          <a href="/">Hotels</a>
          <a href="/">Car Hire</a>
          <a href="/">Support</a>
        </div>

        <hr />

        <p className="copyright">
          © 2026 SkyScanner Clone | Built with React by Tanisha
        </p>
      </div>
    </footer>
  );
}

export default Footer;