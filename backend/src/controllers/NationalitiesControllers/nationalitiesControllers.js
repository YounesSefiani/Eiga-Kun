const tables = require("../../tables");
const fs = require("fs");

// B - BREAD - BROWSE
const browseNationalities = async (req, res) => {
  try {
    const nationalities = await tables.nationalities.readNationalities();
    res.status(200).json(nationalities);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// R - BREAD - READ
const readNationality = async (req, res) => {
  const nationality = await tables.nationalities.readNationalityById(
    req.params.id,
  );
  if (nationality) {
    res.status(200).json(nationality);
  } else {
    res.status(404).json({ error: "Nationality not found" });
  }
};

const readMoviesByNationality = async (req, res) => {
    try {
        const nationalityId = req.params.id;
        const nationality = await tables.nationalities.readNationalityById(nationalityId);
        const name = nationality?.nationality_name;
        if (!nationality) {
            return res.status(404).json({ error: "Nationality not found" });
        }
        const movies = await tables.nationalities.readOneNationalityMovies(nationalityId);
        const filteredMovies = name ? movies.filter((movie) => movie.nationality_name.toLowerCase().includes(name.toLowerCase()),
    )
    : movies;
    if (!filteredMovies || filteredMovies.length === 0) {
        return res.status(404).json({ error: "No movies found for this nationality" });
    }
        res.status(200).json({ name, filteredMovies});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const readSeriesByNationality = async (req, res) => {
    try {
        const nationalityId = req.params.id;
        const nationality = await tables.nationalities.readNationalityById(nationalityId);
        const name = nationality?.nationality_name;
        if (!nationality) {
            return res.status(404).json({ error: "Nationality not found" });
        }
        const series = await tables.nationalities.readOneNationalitySeries(nationalityId);
        const filteredSeries = name ? series.filter((serie) => serie.nationality_name.toLowerCase().includes(name.toLowerCase()),
    )
    : series;
    if (!filteredSeries || filteredSeries.length === 0) {
        return res.status(404).json({ error: "No series found for this nationality" });
    }
        res.status(200).json({ name, filteredSeries});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// E - BREAD - EDIT
const editNationality = async (req, res) => {
  try {
    const { id } = req.params;
    const updateNationality = req.body;
    const { files } = req;

    const nationality = await tables.nationalities.readNationalityById(id);

    const updatedNationalityDatas = {
      nationality_name:
        updateNationality.nationality_name || nationality.nationality_name,
      nationality_flag:
        files?.nationality_flag?.[0]?.filename ||
        updateNationality.nationality_flag ||
        nationality.nationality_flag ||
        null,
      nationality_code:
        updateNationality.nationality_code ||
        nationality.nationality_code ||
        null,
    };

    await tables.nationalities.updateNationality(id, updatedNationalityDatas);
    res.status(200).json({ message: "Nationality updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// A - BREAD - ADD
const addNationality = async (req, res) => {
  const nationality = req.body;
  const { files } = req;

  const nationalityDatas = {
    ...nationality,
    nationality_flag: files?.nationality_flag
      ? files.nationality_flag?.[0]?.filename
      : nationality.nationality_flag || null,
  };

  try {
    const createdNationality =
      await tables.nationalities.createNationality(nationalityDatas);
    res.status(201).json({
      message: "Nationality created successfully",
      id: createdNationality,
      nationalityDatas,
    });
  } catch (error) {
    if (files?.nationality_flag) {
      files.nationality_flag.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Error deleting file:", err);
        });
      });
    }
    res.status(500).json({ error: error.message });
  }
};

// D - BREAD - DELETE
const destroyNationality = async (req, res) => {
    const { id } = req.params;
    try {
        await tables.nationalities.deleteNationality(id);
        res.status(200).json({ message: "Nationality deleted successfully", id});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    browseNationalities,
    readNationality,
    readMoviesByNationality,
    readSeriesByNationality,
    editNationality,
    addNationality,
    destroyNationality,
    
};
