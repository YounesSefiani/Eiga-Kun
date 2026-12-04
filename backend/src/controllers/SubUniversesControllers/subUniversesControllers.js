const tables = require("../../tables");
const fs = require("fs");

// B - BREAD - BROWSE
const browseSubUniverses = async (req, res) => {
  try {
    const subUniverses = await tables.subUniverses.readSubUniverses();
    res.status(200).json(subUniverses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// R - BREAD - READ
const readSubUniverse = async (req, res) => {
    try {
        const subUniverse = await tables.subUniverses.readSubUniverseById(req.params.id);
        if (!subUniverse) {
            return res.status(404).json({ error: "Sub-universe not found." });
        }
        res.status(200).json(subUniverse);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const readMoviesBySubUniverse = async (req, res) => {
  try {
    const subUniverseId = req.params.id;
    const subUniverse = await tables.subUniverses.readSubUniverseById(subUniverseId);
    const name = subUniverse?.sub_universe_name;
    if (!name) {
      return res.status(404).json({ error: "Sous-univers introuvable" });
    }
    const movies = await tables.subUniverses.readOneSubUniverseMovies(subUniverseId);
    const filteredMovies = name
      ? movies.filter((movie) =>
          movie.sub_universe_name.toLowerCase().includes(name.toLowerCase()),
        )
      : movies;
    if (!filteredMovies || filteredMovies.length === 0) {
      return res.status(404).json({ error: "No movies found for this sub-universe." });
    }
    res.status(200).json({ name, movies: filteredMovies });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const readSeriesBySubUniverse = async (req, res) => {
  try {
    const subUniverseId = req.params.id;
    const subUniverse = await tables.subUniverses.readSubUniverseById(subUniverseId);
    const name = subUniverse?.sub_universe_name;
    if (!name) {
      return res.status(404).json({ error: "Sub-universe not found." });
    }
    const series = await tables.subUniverses.readOneSubUniverseSeries(subUniverseId);
    const filteredSeries = name
      ? series.filter((serie) =>
          serie.sub_universe_name.toLowerCase().includes(name.toLowerCase()),
        )
      : series;
    if (!filteredSeries || filteredSeries.length === 0) {
      return res.status(404).json({ error: "No series found for this sub-universe." });
    }
    res.status(200).json({ name, series: filteredSeries });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// E - BREAD - EDIT
const editSubUniverse = async (req, res) => {
    try {
        const { id } = req.params;
        const updateSubUniverse = req.body;
        const { files } = req;

        const subUniverse = await tables.subUniverses.readSubUniverseById(id);
        if (!subUniverse) {
            return res.status(404).json({ error: "Sub-universe not found."})
        };

        const updatedSubUniverseDatas = {
            sub_universe_name: updateSubUniverse.sub_universe_name || subUniverse.sub_universe_name,
            sub_universe_image: files?.sub_universe_image?.[0]?.filename || updateSubUniverse.sub_universe_image || subUniverse.sub_universe_image || null
        };

        await tables.subUniverses.updateSubUniverse(id, updatedSubUniverseDatas);
        res.status(200).json({ message : "Sub-universe updated successfully." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// A - BREAD - ADD
const addSubUniverse = async (req, res) => {
    const subUniverse = req.body;
    const { files } = req;

    const subUniverseDatas = {
        ...subUniverse,
        sub_universe_image: files?.sub_universe_image?.[0]?.filename || subUniverse.sub_universe_image || null
    };

    try {
        const createdSubUniverse = await tables.subUniverses.createSubUniverse(subUniverseDatas);
        res.status(201).json({ message: "Sub-universe created successfully.", id: createdSubUniverse.insertId, subUniverseDatas });
    } catch (error) {
        if (files?.sub_universe_image) {
            files.sub_universe_image.forEach((file) => {
                fs.unlink(file.path, (err) => {
                    if (err) console.error("Error deleting file :", err);
                });
            });
        }
        res.status(500).json({ error: error.message });
    }
};


// D - BREAD - DELETE
const destroySubUniverse = async (req, res) => {
    const { id } = req.params;
    try {
        await tables.subUniverses.deleteSubUniverse(id);
        res.status(200).json({ message: "Sub-universe deleted successfully." });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


module.exports = {
  browseSubUniverses,
  readSubUniverse,
  readMoviesBySubUniverse,
  readSeriesBySubUniverse,
  editSubUniverse,
  addSubUniverse,
  destroySubUniverse,
};
