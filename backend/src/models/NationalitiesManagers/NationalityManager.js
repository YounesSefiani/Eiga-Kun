const AbstractManager = require('../AbstractManager');

class NationalityManager extends AbstractManager {
    constructor() {
        super({ table: 'nationalities' });
    }

    // C - CRUD - CREATE
    async createNationality(nationality) {
        try {
            const [nationalityCreated] = await this.database.query(
                `INSERT INTO ${this.table} (nationality_name, nationality_flag, nationality_code) VALUES (?, ?, ?)`,
                [nationality.nationality_name, nationality.nationality_flag, nationality.nationality_code],
            );
            return nationalityCreated;
        } catch (error) {
            throw error;
        }
    }

    // R - CRUD - READ
    async readNationalities() {
        const [nationalities] = await this.database.query(
            `SELECT * FROM ${this.table}`
        );
        return nationalities;
    }

    async readNationalityById(id) {
        const [nationality] = await this.database.query(
            `SELECT * FROM ${this.table} WHERE id = ?`,
            [id]
        );
        return nationality[0];
    }

    async readNationalitiesInMovie(movieId) {
        const [nationalities] = await this.database.query(
            `SELECT ${this.table}.id, ${this.table}.nationality_name, nationalities_works_personalities.movie_id
            FROM ${this.table}
            JOIN nationalities_works_personalities ON ${this.table}.id = nationalities_works_personalities.nationality_id
            WHERE nationalities_works_personalities.movie_id = ?`,
            [movieId]
        );
        return nationalities;
    }

    async readNationalitiesInSerie(serieId) {
        const [nationalities] = await this.database.query(
            `SELECT ${this.table}.id, ${this.table}.nationality_name, nationalities_works_personalities.serie_id
            FROM ${this.table}
            JOIN nationalities_works_personalities ON ${this.table}.id = nationalities_works_personalities.nationality_id
            WHERE nationalities_works_personalities.serie_id = ?`,
            [serieId]
        );
        return nationalities;
    }

    async readNationalitiesInPersonality(personalityId) {
        const [nationalities] = await this.database.query(
            `SELECT ${this.table}.id, ${this.table}.nationality_name, nationalities_works_personalities.personality_id
            FROM ${this.table}
            JOIN nationalities_works_personalities ON ${this.table}.id = nationalities_works_personalities.nationality_id
            WHERE nationalities_works_personalities.personality_id = ?`,
            [personalityId]
        );
        return nationalities;
    }

    async readOneNationalityMovies(nationalityId) {
        const [movies] = await this.database.query(
            `SELECT movies.*, ${this.table}.nationality_name
            FROM movies
            JOIN nationalities_works_personalities ON movies.id = nationalities_works_personalities.movie_id
            JOIN ${this.table} ON ${this.table}.id = nationalities_works_personalities.nationality_id
            WHERE ${this.table}.id = ?`,
            [nationalityId]
        );
        return movies;
    }

    async readOneNationalitySeries(nationalityId) {
        const [series] = await this.database.query(
            `SELECT series.*, ${this.table}.nationality_name
            FROM series
            JOIN nationalities_works_personalities ON series.id = nationalities_works_personalities.serie_id
            JOIN ${this.table} ON ${this.table}.id = nationalities_works_personalities.nationality_id
            WHERE ${this.table}.id = ?`,
            [nationalityId]
        );
        return series;
    }

    // U - CRUD - UPDATE
    async updateNationality(id, nationality) {
        try {
            const [nationalityUpdated] = await this.database.query(
                `UPDATE ${this.table} SET nationality_name = ?, nationality_flag = ?, nationality_code = ? WHERE id = ?`,
                [nationality.nationality_name, nationality.nationality_flag, nationality.nationality_code, id]
            );
            return nationalityUpdated;
        } catch (error) {
            throw error;
        }
    }

    // D - CRUD - DELETE
    async deleteNationality(id) {
        try {
            const [nationalityDeleted] = await this.database.query(
                `DELETE FROM ${this.table} WHERE id = ?`,
                [id]
            );
            return nationalityDeleted;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = NationalityManager;