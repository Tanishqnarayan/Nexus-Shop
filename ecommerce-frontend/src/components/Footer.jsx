import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <p>&copy; {new Date().getFullYear()} NexusShop. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
