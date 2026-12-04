const AbstractManager = require("../AbstractManager");

class ThemeManager extends AbstractManager {
  constructor() {
    super({ table: "themes" });
  }

  // C - CRUD - CREATE
  async createTheme(theme) {
    try {
      const [themeCreated] = await this.database.query(
        `INSERT INTO ${this.table} (theme_name, theme_movie_picture, theme_serie_picture) VALUES (?, ?, ?)`,
        [
          theme.theme_name,
          theme.theme_movie_picture,
          theme.theme_serie_picture,
        ],
      );
      return themeCreated.insertId;
    } catch (error) {
      throw error;
    }
  }

  // R - CRUD - READ
  async readThemes() {
    const [themes] = await this.database.query(`SELECT * FROM ${this.table}`);
    return themes;
  }

  async readThemeById(id) {
    const [theme] = await this.database.query(
      `SELECT * FROM ${this.table} WHERE id = ?`,
      [id],
    );
    return theme[0];
  }

  async readThemesInMovie(movieId) {
    const [themes] = await this.database.query(
      `SELECT ${this.table}.id, ${this.table}.theme_name, themes_works.movie_id
        FROM ${this.table}
        JOIN themes_works ON ${this.table}.id = themes_works.theme_id
        WHERE themes_works.movie_id = ?`,
      [movieId],
    );
    return themes;
  }

  async readThemesInSerie(serieId) {
    const [themes] = await this.database.query(
      `SELECT ${this.table}.id, ${this.table}.theme_name, themes_works.serie_id
        FROM ${this.table}
        JOIN themes_works ON ${this.table}.id = themes_works.theme_id
        WHERE themes_works.serie_id = ?`,
      [serieId],
    );
    return themes;
  }

  async readOneThemeMovies(themeId) {
    const [movies] = await this.database.query(
      `SELECT movies.*, ${this.table}.theme_name
        FROM movies
        JOIN themes_works ON movies.id = themes_works.movie_id
        JOIN ${this.table} ON ${this.table}.id = themes_works.theme_id
        WHERE themes_works.theme_id = ?`,
      [themeId],
    );
    return movies;
  }

  async readOneThemeSeries(themeId) {
    const [series] = await this.database.query(
      `SELECT series.*, ${this.table}.theme_name
            FROM series
            JOIN themes_works ON series.id = themes_works.serie_id
            JOIN ${this.table} ON ${this.table}.id = themes_works.theme_id
            WHERE themes_works.theme_id = ?`,
      [themeId],
    );
    return series;
  }

  // U - CRUD - UPDATE
  async updateTheme(id, theme) {
    const [themeUpdated] = await this.database.query(
      `UPDATE ${this.table} SET theme_name = ?, theme_movie_picture = ?, theme_serie_picture = ? WHERE id = ?`,
      [
        theme.theme_name,
        theme.theme_movie_picture,
        theme.theme_serie_picture,
        id,
      ],
    );
    return themeUpdated.affectedRows;
  }

  // D - CRUD - DELETE
  async deleteTheme(id) {
    const [themeDeleted] = await this.database.query(
      `DELETE FROM ${this.table} WHERE id = ?`,
      [id],
    );
    return themeDeleted.affectedRows;
  }
}

module.exports = ThemeManager;
