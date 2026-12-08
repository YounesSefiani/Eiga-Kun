import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import EigaKunLogo from "../../../assets/EigaKunLogo.png";
import "./PhoneHeader.css";

const PhoneHeader = () => {
  return (
    <div className="phoneHeader">
      <img src={EigaKunLogo} alt="Eiga-Kun Logo" />
      <form>
        <input type="text" placeholder="Search..." />
        <button type="submit">
          <FontAwesomeIcon icon={faSearch} />
        </button>
      </form>
    </div>
  );
};

export default PhoneHeader;
