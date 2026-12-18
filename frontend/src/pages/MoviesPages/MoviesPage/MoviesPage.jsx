import { useState } from "react";
import { useLoaderData, Link } from "react-router-dom";
import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";
import HorizontalScroll from "../../../components/HorizontalScroll/HorizontalScroll";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-solid-svg-icons";
import "./MoviesPage.css";

const MoviesPage = () => {
  const movies = useLoaderData();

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

  const movies2026 = movies
    .filter((movie) => new Date(movie.release_date).getFullYear() === 2026)
    .sort((a, b) => new Date(a.release_date) - new Date(b.release_date));

  const movies2027 = movies
    .filter((movie) => new Date(movie.release_date).getFullYear() === 2027)
    .sort((a, b) => new Date(a.release_date) - new Date(b.release_date));

  return (
    <div className="moviesPage">
      <Carousel activeIndex={index} onSelect={handleSelect}>
        <Carousel.Item>
          <img
            src="https://image.tmdb.org/t/p/original/escYxoJ3558EBGS97cnvaMH2nHU.jpg"
            alt="Avengers Doomsday"
          />
          <Carousel.Caption>
            <h3>Je suis Doom !</h3>
            <p>
              Les Avengers, les X-Men et les Quatre Fantastiques face à une plus
              grande menace !
              <br />
              Avengers : Doomsday, au cinéma le 16 Décembre 2026 !
            </p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
            src="https://image.tmdb.org/t/p/original/hG48hKhyWiTCCgrJqf1YMre2k6j.jpg"
            alt="Sonic 4"
          />
          <Carousel.Caption>
            <h3>En quatrième vitesse !</h3>
            <p>
              Sonic et sa bande sont de retour pour un quatrième opus.
              <br />
              Sonic 4, au cinéma le 31 Mars 2027!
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
      <div className="moviesPageContainer">
        <h3>Ils ont fait l'année 2026</h3>
        <div className="moviesLine">
          <HorizontalScroll>
          {movies2026.map((movie) => (
            <Link to={`/movies/${movie.id}`} key={movie.id} className="movieCard">
              {movie.poster ? (
              <img
                src={
                  movie.poster && movie.poster.startsWith("http")
                    ? movie.poster
                    : movie.poster
                      ? `http://localhost:3994/src/assets/Movies/Posters/${movie.poster}`
                      : ""
                }
                alt={movie.title}
              />
              ) : (
                <div className="moviePosterHolder">
                  <FontAwesomeIcon icon={faImage} />
                  <p>Pas d'affiche pour le moment.</p>
                </div>
              )}
              <h4>{movie.title}</h4>
            </Link>
          ))}
          </HorizontalScroll>
        </div>
      </div>
      <div className="moviesPageContainer">
        <h3>Bientôt en 2027</h3>
        <div className="moviesLine">
          <HorizontalScroll>
          {movies2027.map((movie) => (
            <Link to={`/movies/${movie.id}`} key={movie.id} className="movieCard">

              {movie.poster ? (
              <img
                src={
                  movie.poster && movie.poster.startsWith("http")
                    ? movie.poster
                    : movie.poster
                      ? `http://localhost:3994/src/assets/Movies/Posters/${movie.poster}`
                      : ""
                }
                alt={movie.title}
              />
              ) : (
                <div className="moviePosterHolder">
                  <FontAwesomeIcon icon={faImage} />
                  <p>Pas d'affiche pour le moment.</p>
                </div>
              )}
              <h4>{movie.title}</h4>
            </Link>
          ))}
          </HorizontalScroll>
        </div>
      </div>
    </div>
  );
};

export default MoviesPage;
