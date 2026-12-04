const tables = require("../../tables");
const fs = require("fs");

// B - BREAD - BROWSE
const browseUniverses = async (req, res) => {
    try {
        const universes = await tables.universes.readUniverses();
        res.status(200).json(universes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// R - BREAD - READ
const readUniverse = async (req, res) => {
   const universe = await tables.universes.readUniverseById(req.params.id);
   if (!universe) {
       return res.status(404).json({ error: "Universe not found" });
   }
   res.status(200).json(universe);
};

const readFullUniverse = async (req, res) => {
    try {
        const universeId = req.params.id;
        const universe = await tables.universes.readUniverseById(universeId);
        if (!universe) {
            return res.status(404).json({ error: "Universe not found" });
        }
        const subUniverses = await tables.subUniverses.readSubUniversesInUniverse(universeId); 
        const movies = await tables.universes.readOneUniverseMovies(universeId);
        const series = await tables.universes.readOneUniverseSeries(universeId);
        res.status(200).json({ universe, subUniverses, movies, series });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const readMoviesByUniverse = async (req, res) => {
    try {
        const universeId = req.params.id;
        const universe = await tables.universes.readUniverseById(universeId);
        const name = universe?.universe_name;
        if (!name) {
            return res.status(404).json({ error: "Universe not found" });
        }
        const movies = await tables.universes.readOneUniverseMovies(universeId);
        const filteredMovies = name ? movies.filter((movie) => movie.universe_name.toLowerCase().includes(name.toLowerCase()),
    )
    : movies;
    if (!filteredMovies || filteredMovies.length === 0) {
        return res.status(404).json({ error: "No movies found for this universe" });
    }
    res.status(200).json({ name, movies: filteredMovies });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const readSeriesByUniverse = async (req, res) => {
    try {
        const universeId = req.params.id;
        const universe = await tables.universes.readUniverseById(universeId);
        const name = universe?.universe_name;
        if (!name) {
            return res.status(404).json({ error: "Universe not found" });
        }
        const series = await tables.universes.readOneUniverseSeries(universeId);
        const filteredSeries = name ? series.filter((serie) => serie.universe_name.toLowerCase().includes(name.toLowerCase()),
    )
    : series;
    if (!filteredSeries || filteredSeries.length === 0) {
        return res.status(404).json({ error: "No series found for this universe" });
    }
    res.status(200).json({ name, series: filteredSeries });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// E - BREAD - EDIT
const editUniverse = async (req, res) => {
    try {
        const { id } = req.params;
        const updateUniverse = req.body;
        const { files } = req;

        const universe = await tables.universes.readUniverseById(id);
        if (!universe) {
            return res.status(404).json({ error: "Universe not found" });
        }

        const updatedUniverseDatas = {
            universe_name: updateUniverse.universe_name || universe.universe_name,
            universe_image: files?.universe_image?.[0]?.filename || updateUniverse.universe_image || universe.universe_image || null
        };

        await tables.universes.updateUniverse(id, updatedUniverseDatas);
        res.status(200).json({ message: "Universe updated successfully.", id, updatedUniverseDatas });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// A - BREAD - ADD
const addUniverse = async (req, res, next) => {
    const universe = req.body;
    const { files } = req;

    const universeDatas = {
        ...universe,
        universe_image: files?.universe_image?.[0]?.filename || universe.universe_image || null
    }

    try {
        const createdUniverse = await tables.universes.createUniverse(universeDatas);
        res.status(201).json({ message: "Universe created successfully.", id: createdUniverse, universeDatas,});
    } catch (error) {
        if (files?.universe_image) {
            files.universe_image.forEach((file) => {
                fs.unlink(file.path, (err) => {
                    if (err) console.error("Error deleting file :", err);
                });
            });
        }
        res.status(500).json({ error: error.message });
    }
};

// D - BREAD - DELETE
const destroyUniverse = async (req, res) =>  {
    const { id } = req.params;
    try {
        await tables.universes.deleteUniverse(id);
        res.status(200).json({ message: "Universe deleted successfully.", id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    browseUniverses,
    readUniverse,
    readFullUniverse,
    readMoviesByUniverse,
    readSeriesByUniverse,
    editUniverse,
    addUniverse,
    destroyUniverse
};