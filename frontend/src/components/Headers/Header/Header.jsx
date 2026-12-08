import EigaKunLogo from "../../../assets/EigaKunLogo.png";
import "./Header.css";

const Header = () => {
  return (
    <header>
      <img src={EigaKunLogo} alt="EigaKun Logo" />
      <ul>
        <div className="dropdown">
          <button className="dropbtn">Films</button>
          <div className="dropdown-content">
            <a>Films par genres</a>
            <a>Films par thèmes</a>
            <a>Films par streamings</a>
            <a>Tous les films</a>
          </div>
        </div>
        <div className="dropdown">
          <button className="dropbtn">Séries</button>
          <div className="dropdown-content">
            <a>Séries par genres</a>
            <a>Séries par thèmes</a>
            <a>Séries par streamings</a>
            <a>Toutes les séries</a>
          </div>
        </div>
        <a>Personnalités</a>
        <a>Streamings</a>
        <a>Blog</a>
        <form>
          <input type="text" placeholder="Search..." />
          <button type="submit">Go</button>
        </form>
        <a>Se connecter</a>
      </ul>
    </header>
  );
};

export default Header;
