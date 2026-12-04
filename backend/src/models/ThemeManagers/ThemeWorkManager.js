const AbstractManager = require("../AbstractManager");

class ThemeWorkManager extends AbstractManager {
    constructor() {
        super({ table: "themes_works" });
    }

    // C - CRUD - CREATE
    async bindThemeToWork(bindGW) {
        try {
            const [themeToWorkBinded] = await this.database.query(
                `INSERT INTO themes_works (theme_id, movie_id, serie_id) VALUES (?, ?, ?)`,
                [bindGW.theme_id, bindGW.movie_id, bindGW.serie_id]
            );
            return themeToWorkBinded;
        } catch (error) {
            throw error;
        }
    }
    // R - CRUD - READ
    // U - CRUD - UPDATE
    async editThemeWork(id, bindGW) {
        try {
            const [themeToWorkEdited] = await this.database.query(
                `UPDATE themes_works SET theme_id = ?, movie_id = ?, serie_id = ? WHERE id = ?`,
                [bindGW.theme_id, bindGW.movie_id, bindGW.serie_id, id]
            );
            return themeToWorkEdited;
        } catch (error) {
            throw error;
        }
    }
    // D - CRUD - DELETE
}

module.exports = ThemeWorkManager;