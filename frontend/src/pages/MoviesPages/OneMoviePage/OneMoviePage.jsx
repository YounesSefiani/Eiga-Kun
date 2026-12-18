import { useLoaderData } from "react-router-dom";
import CastingContainer from "../../../components/CastingFilmography/CastingContainer/CastingContainer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage, faVideo } from "@fortawesome/free-solid-svg-icons";
import "./OneMoviePage.css";

const OneMoviePage = () => {
  const movie = useLoaderData();

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatDuration = (duration) => {
    if (!duration) return "";
    const [hh, mm] = duration.split(":");
    return `${parseInt(hh, 10)}:${mm}`;
  };

  return (
    <div className="oneMoviePage">
      <div className="oneMoviePageHeader">
        <div className="oneMoviePageHeaderBackground">
          {movie.background ? (
            <img
              src={
                movie.background && movie.background.startsWith("http")
                  ? movie.background
                  : movie.background
                    ? `http://localhost:3994/src/assets/Movies/Backgrounds/${movie.background}`
                    : ""
              }
              alt={`${movie.title} background`}
            />
          ) : null}
        </div>
        <div className="oneMoviePageHeaderContent">
          <div className="oneMoviePageHeaderLeft">
            <div className="oneMoviePagePoster">
              {movie.poster ? (
                <img
                  src={
                    movie.poster && movie.poster.startsWith("http")
                      ? movie.poster
                      : movie.poster
                        ? `http://localhost:3994/src/assets/Movies/Posters/${movie.poster}`
                        : ""
                  }
                  alt={`${movie.title} poster`}
                />
              ) : (
                <div className="oneMoviePagePosterHolder">
                  <FontAwesomeIcon icon={faImage} />
                  <p>Aucune affiche pour le moment</p>
                </div>
              )}
            </div>
          </div>
          <div className="oneMoviePageHeaderRight">
            <div className="oneMoviePageLogo">
              {movie.logo ? (
                <img
                  src={
                    movie.logo && movie.logo.startsWith("http")
                      ? movie.logo
                      : movie.logo
                        ? `http://localhost:3994/src/assets/Movies/Logos/${movie.logo}`
                        : ""
                  }
                  alt={`${movie.title} logo`}
                />
              ) : (
                <h3>{movie.title}</h3>
              )}
            </div>
            <div className="oneMoviePageDetailsSynopsis">
              <div className="oneMoviePageDetails">
                <ul>
                  <li>
                    <b>Date de sortie :</b> <br />
                    {formatDate(movie.release_date)}
                  </li>
                  <li>
                    <b>Durée :</b> <br />
                    {formatDuration(movie.duration)}
                  </li>
                  <li>
                    <b>Genre(s) :</b> <br />
                    {movie.genres &&
                      movie.genres.map((genre) => genre.genre_name).join(", ")}
                  </li>
                  <li>
                    <b>Theme(s) :</b> <br />
                    {movie.themes &&
                      movie.themes.map((theme) => theme.theme_name).join(", ")}
                  </li>
                  <li>
                    <b>Origine(s) :</b> <br />
                    {movie.nationalities &&
                      movie.nationalities
                        .map((nation) => nation.nationality_name)
                        .join(", ")}
                  </li>
                  <li>
                    <b>Sortie sur :</b> <br />
                    {movie.SCREEN}
                  </li>
                  {movie.streamings && movie.streamings.length > 0 && (
                    <li>
                      <b>Disponible sur :</b> <br />
                      {movie.streamings &&
                        movie.streamings.map((streaming) => (
                          <img
                            key={streaming.streaming_name}
                            src={
                              streaming.streaming_icon &&
                              streaming.streaming_icon.startsWith("http")
                                ? streaming.streaming_icon
                                : streaming.streaming_icon
                                  ? `http://localhost:3994/src/assets/Streamings/Logos/${streaming.streaming_icon}`
                                  : ""
                            }
                            alt={streaming.streaming_name}
                          />
                        ))}
                    </li>
                  )}
                  {movie.universes && movie.universes.length > 0 && (
                    <li>
                      <b>Univers :</b> <br />
                      {movie.universes
                        .map((universe) => universe.universe_name)
                        .join(", ")}
                    </li>
                  )}
                  {movie.subUniverses && movie.subUniverses.length > 0 && (
                    <li>
                      <b>Sous-univers :</b> <br />
                      {movie.subUniverses
                        .map((subUniverse) => subUniverse.sub_universe_name)
                        .join(", ")}
                    </li>
                  )}
                </ul>
              </div>
              <div className="oneMoviePageSynopsis">
                <p>{movie.synopsis}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="oneMoviePageCasting">
        <CastingContainer casting={movie.casting} />
      </div>
      <div className="oneMoviePageReviewsTrailer">
        <div className="oneMoviePageReviews">
          <h4>Un avis sur le film "{movie.title}" ?</h4>
        </div>
        <div className="oneMoviePageTrailer">
          <h4>Bande-annonce du film "{movie.title}"</h4>
          <div className="oneMovieTrailerContent">
            {movie.trailer ? (
              <iframe
                src={movie.trailer}
                title={`Bande-annonce du film "${movie.title}"`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="oneMovieTrailerHolder">
                <FontAwesomeIcon icon={faVideo} />
                <p>Aucune bande-annonce disponible.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OneMoviePage;
