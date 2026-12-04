const AbstractManager = require("../AbstractManager");

class StreamingManager extends AbstractManager {
    constructor() {
        super({ table: "streamings"});
    }

    // C - CRUD - CREATE
    async createStreaming(streaming) {
        const [streamingCreated] = await this.database.query(
            `INSERT INTO ${this.table} (streaming_name, streaming_image, streaming_icon) VALUES (?, ?, ?)`,
            [streaming.streaming_name, streaming.streaming_image, streaming.streaming_icon]
        );
        return streamingCreated.insertId;
    }

    // R - CRUD - READ
    async readStreamings() {
        const [streamings] = await this.database.query(
            `SELECT * FROM ${this.table}`
        );
        return streamings;
    }

    async readStreamingById(id) {
        const [streaming] = await this.database.query(
            `SELECT * FROM ${this.table} WHERE id = ?`,
            [id]
        );
        return streaming[0];
    }

    async readMoviesByStreaming(id) {
        const [movies] = await this.database.query(
            `SELECT movies.*, ${this.table}.streaming_name AS streaming_name 
            FROM movies
            JOIN streaming_works ON movies.id = streaming_works.movie_id
            JOIN ${this.table} ON ${this.table}.id = streaming_works.streaming_id
            WHERE ${this.table}.id = ?`,
            [id]
        );
        return movies;
    }

    async readStreamingsInMovie(id) {
        const [streamings] = await this.database.query(
            `SELECT ${this.table}.*, streaming_works.isOriginal  
            FROM ${this.table}
            JOIN streaming_works ON ${this.table}.id = streaming_works.streaming_id
            WHERE streaming_works.movie_id = ?`,
            [id]
        );
        return streamings;
    }

    async readSeriesByStreaming(id) {
        const [series] = await this.database.query(
            `SELECT series.*, ${this.table}.streaming_name AS streaming_name 
            FROM series
            JOIN streaming_works ON series.id = streaming_works.serie_id
            JOIN ${this.table} ON ${this.table}.id = streaming_works.streaming_id
            WHERE ${this.table}.id = ?`,
            [id]
        );
        return series;
    }

    async readStreamingsInSerie(id) {
        const [streamings] = await this.database.query(
            `SELECT ${this.table}.*, streaming_works.isOriginal  
            FROM ${this.table}
            JOIN streaming_works ON ${this.table}.id = streaming_works.streaming_id
            WHERE streaming_works.serie_id = ?`,
            [id]
        );
        return streamings;
    }
    
    // U - CRUD - UPDATE
    async updateStreaming(id, streaming) {
        const [result] = await this.database.query(
            `UPDATE ${this.table} SET streaming_name = ?, streaming_image = ?, streaming_icon = ? WHERE id = ?`,
            [streaming.streaming_name, streaming.streaming_image, streaming.streaming_icon, id]
        );
        return result.affectedRows;
    }

    // D - CRUD - DELETE
    async deleteStreaming(id) {
        const [result] = await this.database.query(
            `DELETE FROM ${this.table} WHERE id = ?`,
            [id]
        );
        return result.affectedRows;
    }
}

module.exports = StreamingManager;