const express = require("express");
const router = express.Router();

// MOVIES //
const moviesControllers = require("./controllers/moviesControllers");
const uploadMovies = require("./Middlewares/Multer/MulterMovies");

router.get("/movies", moviesControllers.browseMovies);
router.get("/movies/:id", moviesControllers.readMovie);
router.get("/movies/:id/full", moviesControllers.readFullMovie);
router.post(
  "/movies",
  uploadMovies.fields([
    { name: "poster", maxCount: 1 },
    { name: "original_poster", maxCount: 1 },
    { name: "background", maxCount: 1 },
    { name: "logo", maxCount: 1 },
    { name: "original_logo", maxCount: 1 },
  ]),
  moviesControllers.addMovie,
);
router.put(
  "/movies/:id",
  uploadMovies.fields([
    { name: "poster", maxCount: 1 },
    { name: "original_poster", maxCount: 1 },
    { name: "background", maxCount: 1 },
    { name: "logo", maxCount: 1 },
    { name: "original_logo", maxCount: 1 },
  ]),
  moviesControllers.editMovie,
);

router.delete("/movies/:id", moviesControllers.destroyMovie);

// SERIES //
const seriesControllers = require("./controllers/seriesControllers");
const uploadSeries = require("./Middlewares/Multer/MulterSeries");

router.get("/series", seriesControllers.browseSeries);
router.get("/series/:id", seriesControllers.readSerie);
router.get("/series/:id/full", seriesControllers.readFullSerie);
router.post(
  "/series",
  uploadSeries.fields([
    { name: "poster", maxCount: 1 },
    { name: "original_poster", maxCount: 1 },
    { name: "background", maxCount: 1 },
    { name: "logo", maxCount: 1 },
    { name: "original_logo", maxCount: 1 },
  ]),
  seriesControllers.addSerie,
);
router.put(
  "/series/:id",
  uploadSeries.fields([
    { name: "poster", maxCount: 1 },
    { name: "original_poster", maxCount: 1 },
    { name: "background", maxCount: 1 },
    { name: "logo", maxCount: 1 },
    { name: "original_logo", maxCount: 1 },
  ]),
  seriesControllers.editSerie,
);
router.delete("/series/:id", seriesControllers.destroySerie);

// SEASONS //
const seasonsControllers = require("./controllers/seasonsControllers");
const uploadSeasons = require("./Middlewares/Multer/MulterSeasons");

router.get("/seasons", seasonsControllers.browseSeasons);
router.get("/seasons/:id", seasonsControllers.readSeason);
router.get("/seasons/:id/episodes", seasonsControllers.readSeasonWithEpisodes);
router.post(
  "/seasons",
  uploadSeasons.fields([{ name: "season_poster", maxCount: 1 }]),
  seasonsControllers.addSeason,
);
router.put(
  "/seasons/:id",
  uploadSeasons.fields([{ name: "season_poster", maxCount: 1 }]),
  seasonsControllers.editSeason,
);
router.delete("/seasons/:id", seasonsControllers.destroySeason);

// EPISODES //
const episodesControllers = require("./controllers/episodesControllers");
const uploadEpisodes = require("./Middlewares/Multer/MulterEpisodes");

router.get("/episodes", episodesControllers.browseEpisodes);
router.get("/episodes/:id", episodesControllers.readEpisodeById);
router.post(
  "/episodes",
  uploadEpisodes.fields([{ name: "episode_image", maxCount: 1 }]),
  episodesControllers.addEpisode,
);
router.put(
  "/episodes/:id",
  uploadEpisodes.fields([{ name: "episode_image", maxCount: 1 }]),
  episodesControllers.editEpisode,
);
router.delete("/episodes/:id", episodesControllers.destroyEpisode);

// PERSONALITIES //
const personalitiesControllers = require("./controllers/personalitiesControllers");
const uploadPersonalities = require("./Middlewares/Multer/MulterPersonnalities");

router.get("/personalities", personalitiesControllers.browsePersonalities);
router.get("/personalities/:id", personalitiesControllers.readPersonality);
router.get(
  "/personalities/:id/full",
  personalitiesControllers.readPersonalityFull,
);
router.post(
  "/personalities",
  uploadPersonalities.fields([{ name: "personality_picture", maxCount: 1 }]),
  personalitiesControllers.addPersonality,
);
router.put(
  "/personalities/:id",
  uploadPersonalities.fields([{ name: "personality_picture", maxCount: 1 }]),
  personalitiesControllers.editPersonality,
);
router.delete(
  "/personalities/:id",
  personalitiesControllers.destroyPersonality,
);

// CASTINGS //
const castingsControllers = require("./controllers/castingsControllers");

router.get("/castings", castingsControllers.browseCastings);
router.get("/castings/:id", castingsControllers.readCasting);
router.post("/castings", castingsControllers.addCasting);
router.put("/castings/:id", castingsControllers.editCasting);
router.delete("/castings/:id", castingsControllers.deleteCasting);

// GENRES //
const genresControllers = require("./controllers/GenresControllers/genresControllers");
const genresWorksControllers = require("./controllers/GenresControllers/genresWorksControllers");
const uploadGenres = require("./Middlewares/Multer/MulterGenres");

router.get("/genres", genresControllers.browseGenres);
router.get("/genres/:id", genresControllers.readGenre);
router.get("/genres/:id/movies", genresControllers.readMoviesByGenre);
router.get("/genres/:id/series", genresControllers.readSeriesByGenre);
router.post(
  "/genres",
  uploadGenres.fields([
    { name: "genre_movie_picture", maxCount: 1 },
    { name: "genre_serie_picture", maxCount: 1 },
  ]),
  genresControllers.addGenre,
);
router.post("/genres/works", genresWorksControllers.linkGenreToWork);
router.put(
  "/genres/:id",
  uploadGenres.fields([
    { name: "genre_movie_picture", maxCount: 1 },
    { name: "genre_serie_picture", maxCount: 1 },
  ]),
  genresControllers.editGenre,
);
router.put(
  "/genres/works/:id",
  genresWorksControllers.editGenreToWork,
);
router.delete("/genres/:id", genresControllers.destroyGenre);

// THEMES //
const themesControllers = require("./controllers/ThemesControllers/themesControllers");
const themesWorksControllers = require("./controllers/ThemesControllers/themesWorksControllers");

const uploadThemes = require("./Middlewares/Multer/MulterThemes");
router.get("/themes", themesControllers.browseThemes);
router.get("/themes/:id", themesControllers.readTheme);
router.get("/themes/:id/movies", themesControllers.readMoviesByTheme);
router.get("/themes/:id/series", themesControllers.readSeriesByTheme);
router.post(
  "/themes",
  uploadThemes.fields([
    { name: "theme_movie_picture", maxCount: 1 },
    { name: "theme_serie_picture", maxCount: 1 },
  ]),
  themesControllers.addTheme,
);
router.put(
  "/themes/:id",
  uploadThemes.fields([
    { name: "theme_movie_picture", maxCount: 1 },
    { name: "theme_serie_picture", maxCount: 1 },
  ]),
  themesControllers.editTheme,
);
router.post("/themes/works", themesWorksControllers.linkThemeToWork);
router.put(
  "/themes/works/:id",
  themesWorksControllers.editThemeToWork,
);

router.delete("/themes/:id", themesControllers.destroyTheme);

// STREAMINGS //
const streamingsControllers = require("./controllers/StreamingsControllers/streamingsControllers");
const streamingsWorksControllers = require("./controllers/StreamingsControllers/streamingsWorksControllers");
const uploadStreamings = require("./Middlewares/Multer/MulterStreamings");
router.get("/streamings", streamingsControllers.browseStreamings);
router.get("/streamings/:id", streamingsControllers.readStreaming);
router.get("/streamings/:id/full", streamingsControllers.readFullStreaming);
router.post(
  "/streamings",
  uploadStreamings.fields([
    { name: "streaming_image", maxCount: 1 },
    { name: "streaming_icon", maxCount: 1 },
  ]),
  streamingsControllers.addStreaming,
);
router.put(
  "/streamings/:id",
  uploadStreamings.fields([
    { name: "streaming_image", maxCount: 1 },
    { name: "streaming_icon", maxCount: 1 },
  ]),
  streamingsControllers.editStreaming,
);
router.post("/streamings/works", streamingsWorksControllers.linkStreamingToWork);
router.put(
  "/streamings/works/:id",
  streamingsWorksControllers.editStreamingToWork,
);

router.delete("/streamings/:id", streamingsControllers.destroyStreaming);

// UNIVERSES //
const universesControllers = require("./controllers/UniversesControllers/universesControllers");
const universesWorksControllers = require("./controllers/UniversesControllers/universesWorksControllers");

const uploadUniverses = require("./Middlewares/Multer/MulterUniverses");
router.get("/universes", universesControllers.browseUniverses);
router.get("/universes/:id", universesControllers.readUniverse);
router.get("/universes/:id/full", universesControllers.readFullUniverse);
router.get("/universes/:id/movies", universesControllers.readMoviesByUniverse);
router.get("/universes/:id/series", universesControllers.readSeriesByUniverse);
router.post(
  "/universes",
  uploadUniverses.fields([{ name: "universe_image", maxCount: 1 }]),
  universesControllers.addUniverse,
);
router.put(
  "/universes/:id",
  uploadUniverses.fields([{ name: "universe_image", maxCount: 1 }]),
  universesControllers.editUniverse,
);
router.delete("/universes/:id", universesControllers.destroyUniverse);
router.post("/universes/works", universesWorksControllers.linkUniverseToWork);
router.put("/universes/works/:id", universesWorksControllers.editUniverseToWork);

// SUB-UNIVERSES //
const subUniversesControllers = require("./controllers/SubUniversesControllers/subUniversesControllers");
const subUniversesWorksControllers = require("./controllers/SubUniversesControllers/subUniversesWorksControllers");
const uploadSubUniverses = require("./Middlewares/Multer/MulterSubUniverses");
router.get("/subUniverses", subUniversesControllers.browseSubUniverses);
router.get("/subUniverses/:id", subUniversesControllers.readSubUniverse);
router.get("/subUniverses/:id/movies", subUniversesControllers.readMoviesBySubUniverse);
router.get("/subUniverses/:id/series", subUniversesControllers.readSeriesBySubUniverse);
router.post(
  "/subUniverses",
  uploadSubUniverses.fields([{ name: "sub_universe_image", maxCount: 1 }]),
  subUniversesControllers.addSubUniverse,
);
router.put(
  "/subUniverses/:id",
  uploadSubUniverses.fields([{ name: "sub_universe_image", maxCount: 1 }]),
  subUniversesControllers.editSubUniverse,
);
router.delete("/subUniverses/:id", subUniversesControllers.destroySubUniverse);
router.post("/subUniverses/works", subUniversesWorksControllers.linkSubUniverseToWork);
router.put("/subUniverses/works/:id", subUniversesWorksControllers.editSubUniverseToWork);

// NATIONALITIES //
const nationalitiesControllers = require("./controllers/NationalitiesControllers/nationalitiesControllers");
const nationalitiesWPControllers = require("./controllers/NationalitiesControllers/nationalitiesWPControllers");
const uploadNationalities = require("./Middlewares/Multer/MulterNationalities");
router.get("/nationalities", nationalitiesControllers.browseNationalities);
router.get("/nationalities/:id", nationalitiesControllers.readNationality);
router.get("/nationalities/:id/movies", nationalitiesControllers.readMoviesByNationality);
router.get("/nationalities/:id/series", nationalitiesControllers.readSeriesByNationality);
router.post(
  "/nationalities",
  uploadNationalities.fields([{ name: "nationality_flag", maxCount: 1 }]),
  nationalitiesControllers.addNationality,
);
router.put(
  "/nationalities/:id",
  uploadNationalities.fields([{ name: "nationality_flag", maxCount: 1 }]),
  nationalitiesControllers.editNationality,
);
router.delete("/nationalities/:id", nationalitiesControllers.destroyNationality);
router.post("/nationalities/works", nationalitiesWPControllers.linkNationalityToWorkPersonality);
router.put("/nationalities/works/:id", nationalitiesWPControllers.editNationalityToWorkPersonality);
router.delete("/nationalities/works/:id", nationalitiesWPControllers.unlinkNationalityToWorkPersonality);

module.exports = router;
