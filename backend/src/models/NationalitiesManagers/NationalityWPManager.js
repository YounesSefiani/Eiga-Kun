const AbstractManager = require("../AbstractManager");

class NationalityWPManager extends AbstractManager {
    constructor() {
        super({ table: "nationalities_works_personalities" });
    }

    // C - CRUD - CREATE
    async bindNationalityToWorkPersonality(bindNWP) {
        try {
            const [genreToWorkBinded] = await this.database.query(
                `INSERT INTO ${this.table} (nationality_id, movie_id, serie_id, personality_id) VALUES (?, ?, ?, ?)`,
                [bindNWP.nationality_id, bindNWP.movie_id, bindNWP.serie_id, bindNWP.personality_id]
            );
            return genreToWorkBinded;
        } catch (error) {
            throw error;
        }
    }
    // R - CRUD - READ
    // U - CRUD - UPDATE
    async editNationalityWP(id, bindNWP) {
        try {
            const [nationalityWPEdited] = await this.database.query(
                `UPDATE ${this.table} SET nationality_id = ?, movie_id = ?, serie_id = ?, personality_id = ? WHERE id = ?`,
                [bindNWP.nationality_id, bindNWP.movie_id, bindNWP.serie_id, bindNWP.personality_id, id]
            );
            return nationalityWPEdited;
        } catch (error) {
            throw error;
        }
    }
    // D - CRUD - DELETE
    async deleteNationalityWP(id) {
        try {
            const [nationalityWPDeleted] = await this.database.query(
                `DELETE FROM ${this.table} WHERE id = ?`,
                [id]
            );
            return nationalityWPDeleted;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = NationalityWPManager;