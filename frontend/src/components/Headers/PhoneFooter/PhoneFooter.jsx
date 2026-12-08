import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFilm,
  faTv,
  faStar,
  faDisplay,
  faNewspaper,
} from "@fortawesome/free-solid-svg-icons";
import "./PhoneFooter.css";

const PhoneFooter = () => {
  return (
    <footer>
      <ul>
        <li>
          <FontAwesomeIcon icon={faFilm} />
          <a>Films</a>
        </li>
        <li>
          <FontAwesomeIcon icon={faTv} /> <a>Séries</a>
        </li>
        <li>
          <FontAwesomeIcon icon={faStar} /> <a>Personnalités</a>
        </li>
        <li>
          <FontAwesomeIcon icon={faDisplay} /> <a>Streamings</a>
        </li>
        <li>
          <FontAwesomeIcon icon={faNewspaper} /> <a>Blog</a>
        </li>
      </ul>
    </footer>
  );
};

export default PhoneFooter;
