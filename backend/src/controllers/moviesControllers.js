const tables = require("../tables");
const fs = require("fs");
const path = require("path");

// B - BREAD - BROWSE
const browseMovies = async (req, res) => {
  try {
    const movies = await tables.movies.readMovies();
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// R - BREAD - READ ONE
const readMovie = async (req, res) => {
  const movie = await tables.movies.readMovieById(req.params.id);
  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  } else {
    res.status(200).json(movie);
  }
};

const readFullMovie = async (req, res) => {
  try {
    const movie = await tables.movies.readMovieById(req.params.id);
    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    const genres = await tables.genres.readGenresInMovie(movie.id);
    movie.genres = genres || [];
    
    const themes = await tables.themes.readThemesInMovie(movie.id);
    movie.themes = themes || [];

    const universes = await tables.universes.readUniversesInMovie(movie.id);
    movie.universes = universes || [];

    const subUniverses = await tables.subUniverses.readSubUniversesInMovie(movie.id);
    movie.subUniverses = subUniverses || [];

    const streamings = await tables.streamings.readStreamingsInMovie(movie.id);
    movie.streamings = streamings || [];

    const nationalities = await tables.nationalities.readNationalitiesInMovie(movie.id);
    movie.nationalities = nationalities || [];

    const casting = await tables.castings.readCastingMovie(movie.id);
    movie.casting = casting || [];
    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// E - BREAD - EDIT
const editMovie = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateMovie = req.body;
    const { files } = req;

    const movie = await tables.movies.readMovieById(id);

    if (!movie) {
      return res.status(404).json({ message: "Movie not found." });
    }

    const updatedMovieDatas = {
      id,
      title: updateMovie.title !== undefined ? updateMovie.title : movie.title,
      original_title:
        updateMovie.original_title !== undefined
          ? updateMovie.original_title
          : movie.original_title,
      poster: files?.poster
        ? files.poster[0].filename
        : updateMovie.poster !== undefined
          ? updateMovie.poster
          : movie.poster,
      original_poster: files?.original_poster
        ? files.original_poster[0].filename
        : updateMovie.original_poster !== undefined
          ? updateMovie.original_poster
          : movie.original_poster,
      background: files?.background
        ? files.background[0].filename
        : updateMovie.background !== undefined
          ? updateMovie.background
          : movie.background,
      logo: files?.logo
        ? files.logo[0].filename
        : updateMovie.logo !== undefined
          ? updateMovie.logo
          : movie.logo,
      original_logo: files?.original_logo
        ? files.original_logo[0].filename
        : updateMovie.original_logo !== undefined
          ? updateMovie.original_logo
          : movie.original_logo,
      trailer:
        updateMovie.trailer !== undefined ? updateMovie.trailer : movie.trailer,
      synopsis:
        updateMovie.synopsis !== undefined
          ? updateMovie.synopsis
          : movie.synopsis,
      release_date:
        updateMovie.release_date !== undefined
          ? updateMovie.release_date
          : movie.release_date,
      duration:
        updateMovie.duration !== undefined
          ? updateMovie.duration
          : movie.duration,
      SCREEN:
        updateMovie.SCREEN !== undefined ? updateMovie.SCREEN : movie.SCREEN,
    };

    await tables.movies.updateMovie(id, updatedMovieDatas);

    const updatedMovie = await tables.movies.readMovieById(id);
    if (!updatedMovie) {
      return res
        .status(404)
        .json({ message: "Movie not found after update." });
    }
    res.status(200).json({
      message: "Movie updated successfully.",
      updateMovie: updatedMovie,
    });
  } catch (err) {
    console.error("Error updating movie:", err);
    next(err);
    res.status(500).json({ error: "Error updating movie." });
  }
};

// A - BREAD - ADD
const addMovie = async (req, res, next) => {
  const movie = req.body;
  const { files } = req;

  const movieDatas = {
    ...movie,
    poster: files?.poster ? files.poster[0].filename : movie.poster || null,
    original_poster: files?.original_poster
      ? files.original_poster[0].filename
      : movie.original_poster || null,
    background: files?.background
      ? files.background[0].filename
      : movie.background || null,
    logo: files?.logo ? files.logo[0].filename : movie.logo || null,
    original_logo: files?.original_logo
      ? files.original_logo[0].filename
      : movie.original_logo || null,
  };
  try {
    const createdMovie = await tables.movies.createMovie(movieDatas);
    res.status(201).json({
      message: "Film ajouté avec succès.",
      id: createdMovie,
      movieDatas,
    });
  } catch (error) {
    if (files?.poster) {
      files.poster.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err)
            console.error("Erreur lors de la suppression du fichier:", err);
        });
      });
    }
    if (files?.original_poster) {
      files.original_poster.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err)
            console.error("Erreur lors de la suppression du fichier:", err);
        });
      });
    }
    if (files?.background) {
      files.background.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err)
            console.error("Erreur lors de la suppression du fichier:", err);
        });
      });
    }
    if (files?.logo) {
      files.logo.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err)
            console.error("Erreur lors de la suppression du fichier:", err);
        });
      });
    }
    if (files?.original_logo) {
      files.original_logo.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err)
            console.error("Erreur lors de la suppression du fichier:", err);
        });
      });
    }
    res
      .status(500)
      .json({
        error: "Erreur lors de la création du film",
        details: error.message,
      });
    next(error);
    console.error(error);
  }
};

// D - BREAD - DELETE
const destroyMovie = async (req, res, next) => {
  const { id } = req.params;
  try {
    await tables.movies.deleteMovie(id);
    res.status(200).json({ message: "Film supprimé avec succès." });
  } catch (err) {
    console.error("Erreur lors de la suppression du film :", err);
    next(err);
    res.status(500).json({ error: "Erreur lors de la suppression du film." });
  }
};

module.exports = {
  browseMovies,
  readMovie,
  readFullMovie,
  editMovie,
  addMovie,
  destroyMovie,
};
