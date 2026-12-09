import { useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const now = new Date();
  const avengersCountDown = new Date("2026-12-16");
  const timeDiff = avengersCountDown - now;
  const daysLeft = String(
    Math.floor(timeDiff / (1000 * 60 * 60 * 24)),
  ).padStart(2, "0");
  const hoursLeft = String(
    Math.floor((timeDiff / (1000 * 60 * 60)) % 24),
  ).padStart(2, "0");
  const minutesLeft = String(
    Math.floor((timeDiff / (1000 * 60)) % 60),
  ).padStart(2, "0");
  const secondsLeft = String(Math.floor((timeDiff / 1000) % 60)).padStart(
    2,
    "0",
  );

  return (
    <div className="app">
      <div className="homePage">
        <Carousel activeIndex={index} onSelect={handleSelect}>
          <Carousel.Item>
            <img
              src="https://image.tmdb.org/t/p/original/Ad0C6CKwmp9mNz2iit2r9shuZTN.jpg"
              alt="Avengers : Doomsday"
            />
            <Carousel.Caption>
              <h3>Doomsday approche !</h3>
              <p>
                Les Avengers doivent se préparer à la plus grande menace.
                <br />
                Avengers : Doomsday, le 16 Décembre au cinéma !
              </p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              src="https://image.tmdb.org/t/p/original/uyCbQmAn07QBcHEQCbTp0z0kN3F.jpg"
              alt="Harry Potter"
            />
            <Carousel.Caption>
              <h3>Harry Potter, une nouvelle histoire !</h3>
              <p>
                Découvrez les nouvelles aventures de Harry Potter.
                <br />
                Harry Potter, la série, le 25 Décembre sur HBO MAX !
              </p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item>
            <img
              src="https://image.tmdb.org/t/p/original/9jmoUKnbUEkq0YpjPhhRZl6Kb1m.jpg"
              alt="Patrick Stewart"
            />
            <Carousel.Caption>
              <h3>Patrick Stewart nous a quitté (1940 - 2026) !</h3>
              <p>
                Le célèbre interprète de Charles Xavier (X-Men) et Capitain
                Picard (Star-Trek), Sir Patrick Stewart est décédé à l'âge de 86
                ans.
              </p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
        <div className="avengers-countdown">
          <div className="avengers-countdown-content">
            <div className="avengers-countdown-left">
              <img
                src="https://image.tmdb.org/t/p/original/escYxoJ3558EBGS97cnvaMH2nHU.jpg"
                alt="Avengers : Doomsday"
              />
            </div>
            <div className="avengers-countdown-right">
              <img
                src="https://image.tmdb.org/t/p/original/ggTGX5lMwzoSbm2WmlAFBK0EQdO.png"
                alt="Avengers Logo"
              />
              <div className="avengers-countdown-timer">
                <p>
                  {daysLeft} :<br />
                  jours
                </p>
                <p>
                  {hoursLeft} :<br />
                  heures
                </p>
                <p>
                  {minutesLeft} :<br />
                  minutes
                </p>
                <p>
                  {secondsLeft} :<br />
                  secondes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
