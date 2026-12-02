const tables = require("../tables");
const fs = require("fs");
const path = require("path");

// B - BREAD - BROWSE
const browseGenres = async (req, res) => {
  try {
    const genres = await tables.genres.readGenres();
    res.status(200).json(genres);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// R - BREAD - READ
const readGenre = async (req, res) => {
  const genre = await tables.genres.readGenreById(req.params.id);
  if (!genre) {
    return res.status(404).json({ error: "Genre not found" });
  }
  res.status(200).json(genre);
};

const readMoviesByGenre = async (req, res) => {
  try {
    const genreId = req.params.id;
    const genre = await tables.genres.readGenreById(genreId);
    const name = genre?.genre_name;
    if (!name) {
      return res.status(404).json({ error: "Genre not found" });
    }
    const movies = await tables.genres.readOneGenreMovies(genreId);
    const filteredMovies = name
      ? movies.filter((movie) =>
          movie.genre_name.toLowerCase().includes(name.toLowerCase()),
        )
      : movies;
    if (!filteredMovies || filteredMovies.length === 0) {
      return res.status(404).json({ error: "No movies found for this genre" });
    }
    res.status(200).json({ name, filteredMovies });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const readSeriesByGenre = async (req, res) => {
  try {
    const genreId = req.params.id;
    const genre = await tables.genres.readGenreById(genreId);
    const name = genre?.genre_name;
    if (!name) {
      return res.status(404).json({ error: "Genre not found" });
    }
    const series = await tables.genres.readOneGenreSeries(genreId);
    const filteredSeries = name
      ? series.filter((serie) =>
          serie.genre_name.toLowerCase().includes(name.toLowerCase()),
        )
      : series;
    if (!filteredSeries || filteredSeries.length === 0) {
      return res.status(404).json({ error: "No series found for this genre" });
    }
    res.status(200).json({ name, filteredSeries });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// E - BREAD - EDIT
const editGenre = async (req, res) => {
  try {
    const { id } = req.params;
    const updateGenre = req.body;
    const { files } = req;

    const genre = await tables.genres.readGenreById(id);

    const updatedGenreDatas = {
      genre_name: updateGenre.genre_name || genre.genre_name,
      genre_movie_picture:
        files?.genre_movie_picture?.[0]?.filename ||
        updateGenre.genre_movie_picture ||
        genre.genre_movie_picture ||
        null,
      genre_serie_picture:
        files?.genre_serie_picture?.[0]?.filename ||
        updateGenre.genre_serie_picture ||
        genre.genre_serie_picture ||
        null,
    };

    await tables.genres.updateGenre(id, updatedGenreDatas);
    res
      .status(200)
      .json({ message: "Genre updated successfully", id, updatedGenreDatas });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// A - BREAD - ADD
const addGenre = async (req, res, next) => {
  const genre = req.body;
  const { files } = req;

  const genreDatas = {
    ...genre,
    genre_movie_picture: files?.genre_movie_picture
      ? files.genre_movie_picture[0].filename
      : genre.genre_movie_picture || null,
    genre_serie_picture: files?.genre_serie_picture
      ? files.genre_serie_picture[0].filename
      : genre.genre_serie_picture || null,
  };

  try {
    const createdGenre = await tables.genres.createGenre(genreDatas);
    res.status(201).json({
      message: "Le genre a été crée avec succès.",
      id: createdGenre,
      genreDatas,
    });
  } catch (error) {
    if (files?.genre_movie_picture) {
      files.genre_movie_picture.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Erreur de suppression du fichier:", err);
        });
      });
    }
    if (files?.genre_serie_picture) {
      files.genre_serie_picture.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Erreur de suppression du fichier:", err);
        });
      });
    }
    res.status(500).json({ error: error.message });
  }
};

// D - BREAD - DELETE
const destroyGenre = async (req, res) => {
  const { id } = req.params;
  try {
    await tables.genres.deleteGenre(id);
    res.status(200).json({ message: "Genre deleted successfully", id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  browseGenres,
  readGenre,
  editGenre,
  addGenre,
  readMoviesByGenre,
  readSeriesByGenre,
  destroyGenre,
};
