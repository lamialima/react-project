import logo from "../assets/brand_logo.png";

const Navigation = () => {
  return (
    <nav className="container">
      <div className="logo">
        <img src={logo} alt="Brand Logo" />
      </div>

      <ul>
        <li>Menu</li>
        <li>Location</li>
        <li>Contact</li>
        <li>About</li>
      </ul>

      <button>Login</button>
    </nav>
  );
};

export default Navigation;