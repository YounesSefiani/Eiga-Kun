const AbstractManager = require("../AbstractManager");

class GenreManager extends AbstractManager {
  constructor() {
    super({ table: "genres" });
  }

  // C - CRUD - CREATE
  async createGenre(genre) {
    try {
      const [genreCreated] = await this.database.query(
        `INSERT INTO ${this.table} (genre_name, genre_movie_picture, genre_serie_picture) VALUES (?, ?, ?)`,
        [
          genre.genre_name,
          genre.genre_movie_picture,
          genre.genre_serie_picture,
        ],
      );
      return genreCreated.insertId;
    } catch (error) {
      throw error;
    }
  }

  // R - CRUD - READ
  async readGenres() {
    const [genres] = await this.database.query(`SELECT * FROM ${this.table}`);
    return genres;
  }

  async readGenreById(id) {
    const [genre] = await this.database.query(
      `SELECT * FROM ${this.table} WHERE id = ?`,
      [id],
    );
    return genre[0];
  }

  async readGenresInMovie(movieId) {
    const [genres] = await this.database.query(
      `SELECT ${this.table}.id, ${this.table}.genre_name, genres_works.movie_id
        FROM ${this.table}
        JOIN genres_works ON ${this.table}.id = genres_works.genre_id
        WHERE genres_works.movie_id = ?`,
      [movieId],
    );
    return genres;
  }

  async readGenresInSerie(serieId) {
    const [genres] = await this.database.query(
      `SELECT ${this.table}.id, ${this.table}.genre_name, genres_works.serie_id
        FROM ${this.table}
        JOIN genres_works ON ${this.table}.id = genres_works.genre_id
        WHERE genres_works.serie_id = ?`,
      [serieId],
    );
    return genres;
  }

  async readOneGenreMovies(genreId) {
    const [movies] = await this.database.query(
      `SELECT movies.*, ${this.table}.genre_name
        FROM movies
        JOIN genres_works ON movies.id = genres_works.movie_id
        JOIN ${this.table} ON ${this.table}.id = genres_works.genre_id
        WHERE genres_works.genre_id = ?`,
      [genreId],
    );
    return movies;
  }

  async readOneGenreSeries(genreId) {
    const [series] = await this.database.query(
      `SELECT series.*, ${this.table}.genre_name
            FROM series
            JOIN genres_works ON series.id = genres_works.serie_id
            JOIN ${this.table} ON ${this.table}.id = genres_works.genre_id
            WHERE genres_works.genre_id = ?`,
      [genreId],
    );
    return series;
  }

  // U - CRUD - UPDATE
  async updateGenre(id, genre) {
    const [genreUpdated] = await this.database.query(
      `UPDATE ${this.table} SET genre_name = ?, genre_movie_picture = ?, genre_serie_picture = ? WHERE id = ?`,
      [
        genre.genre_name,
        genre.genre_movie_picture,
        genre.genre_serie_picture,
        id,
      ],
    );
    return genreUpdated.affectedRows;
  }

  // D - CRUD - DELETE
  async deleteGenre(id) {
    const [genreDeleted] = await this.database.query(
      `DELETE FROM ${this.table} WHERE id = ?`,
      [id],
    );
    return genreDeleted.affectedRows;
  }
}

module.exports = GenreManager;
