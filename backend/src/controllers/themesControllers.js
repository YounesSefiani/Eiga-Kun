const tables = require("../tables");
const fs = require("fs");
const path = require("path");

// B - BREAD - BROWSE
const browseThemes = async (req, res) => {
  try {
    const themes = await tables.themes.readThemes();
    res.status(200).json(themes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// R - BREAD - READ
const readTheme = async (req, res) => {
  const theme = await tables.themes.readThemeById(req.params.id);
  if (!theme) {
    return res.status(404).json({ error: "Theme not found" });
  }
  res.status(200).json(theme);
};

const readMoviesByTheme = async (req, res) => {
  try {
    const themeId = req.params.id;
    const theme = await tables.themes.readThemeById(themeId);
    const name = theme?.theme_name;
    if (!name) {
      return res.status(404).json({ error: "Theme not found" });
    }
    const movies = await tables.themes.readOneThemeMovies(themeId);
    const filteredMovies = name
      ? movies.filter((movie) =>
          movie.theme_name.toLowerCase().includes(name.toLowerCase()),
        )
      : movies;
    if (!filteredMovies || filteredMovies.length === 0) {
      return res.status(404).json({ error: "No movies found for this theme" });
    }
    res.status(200).json({ name, filteredMovies });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const readSeriesByTheme = async (req, res) => {
  try {
    const themeId = req.params.id;
    const theme = await tables.themes.readThemeById(themeId);
    const name = theme?.theme_name;
    if (!name) {
      return res.status(404).json({ error: "Theme not found" });
    }
    const series = await tables.themes.readOneThemeSeries(themeId);
    const filteredSeries = name
      ? series.filter((serie) =>
          serie.theme_name.toLowerCase().includes(name.toLowerCase()),
        )
      : series;
    if (!filteredSeries || filteredSeries.length === 0) {
      return res.status(404).json({ error: "No series found for this theme" });
    }
    res.status(200).json({ name, filteredSeries });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// E - BREAD - EDIT
const editTheme = async (req, res) => {
  try {
    const { id } = req.params;
    const updateTheme = req.body;
    const { files } = req;

    const theme = await tables.themes.readThemeById(id);

    const updatedThemeDatas = {
      theme_name: updateTheme.theme_name || theme.theme_name,
      theme_movie_picture:
        files?.theme_movie_picture?.[0]?.filename ||
        updateTheme.theme_movie_picture ||
        theme.theme_movie_picture ||
        null,
      theme_serie_picture:
        files?.theme_serie_picture?.[0]?.filename ||
        updateTheme.theme_serie_picture ||
        theme.theme_serie_picture ||
        null,
    };

    await tables.themes.updateTheme(id, updatedThemeDatas);
    res
      .status(200)
      .json({ message: "Thème mise à jour avec succès", id, updatedThemeDatas });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// A - BREAD - ADD
const addTheme = async (req, res, next) => {
  const theme = req.body;
  const { files } = req;

  const themeDatas = {
    ...theme,
    theme_movie_picture: files?.theme_movie_picture
      ? files.theme_movie_picture[0].filename
      : theme.theme_movie_picture || null,
    theme_serie_picture: files?.theme_serie_picture
      ? files.theme_serie_picture[0].filename
      : theme.theme_serie_picture || null,
  };

  try {
    const createdTheme = await tables.themes.createTheme(themeDatas);
    res.status(201).json({
      message: "Le thème a été créé avec succès.",
      id: createdTheme,
      themeDatas,
    });
  } catch (error) {
    if (files?.theme_movie_picture) {
      files.theme_movie_picture.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Erreur de suppression du fichier:", err);
        });
      });
    }
    if (files?.theme_serie_picture) {
      files.theme_serie_picture.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Erreur de suppression du fichier:", err);
        });
      });
    }
    res.status(500).json({ error: error.message });
  }
};

// D - BREAD - DELETE
const destroyTheme = async (req, res) => {
  const { id } = req.params;
  try {
    await tables.themes.deleteTheme(id);
    res.status(200).json({ message: "Thème supprimé avec succès", id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  browseThemes,
  readTheme,
  editTheme,
  addTheme,
  readMoviesByTheme,
  readSeriesByTheme,
  destroyTheme,
};
