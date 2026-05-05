const express = require("express");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("./Chinook_Sqlite.sqlite");
const app = express();
app.use(express.json());

// Test route: list all tables in the database
app.get('/tables', (req, res) => {
const stmt = db.prepare(
"SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
);
res.json(stmt.all());
});
app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});



app.get('/artists', (req, res) => {

    const artists = db.prepare(
    "SELECT * FROM ARTIST"
    );
    res.json(artists.all());
    });
    app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");

});

app.get("/artists/:id/albums", (req, res) => {
    const stmt = db.prepare(`
        SELECT DISTINCT Album.AlbumId, Album.Title
        FROM Album
        JOIN Track ON Track.AlbumId = Album.AlbumId
        WHERE Album.ArtistId = ?
        AND Track.Milliseconds > 300000
    `);

    const albums = stmt.all(req.params.id);

    if (albums.length === 0) {
        return res.status(404).json({ error: "No albums found" });
    }

    res.json(albums);
});


app.get('/tracks', (req, res) => {

    const stmt = db.prepare(
    "SELECT * FROM TRACK"
    );
    res.json(stmt.all());
    });
    app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");

});

app.get("/tracks/long", (req, res) => {

    const stmt = db.prepare(`
    SELECT TRACK.MILLISECONDS, TRACK.NAME
    FROM TRACK
    WHERE TRACK.MILLISECONDS > 300000
    `);
    const tracks = stmt.all();
    if (tracks.length === 0) {
    return res.status(404).json({ error: "No tracks found" });
    }
    console.log("Server running on http://localhost:3000");
    res.json(tracks);
});


app.get('/genres', (req, res) => {

    const stmt = db.prepare(
    "SELECT * FROM GENRE"
    );
    res.json(stmt.all());
    });
    app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");

});


app.get("/genres/:id/stats", (req, res) => {
    const stmt = db.prepare(`
    SELECT Genre.GenreId, Genre.Name
    FROM GENRE
    WHERE Genre.GenreId = ?
    `);
    const genres = stmt.all(req.params.id);
    if (genres.length === 0) {
    return res.status(404).json({ error: "No genre found" });
    }
    console.log("Server running on http://localhost:3000");
    res.json(genres);
});


app.get('/playlists', (req, res) => {

    const stmt = db.prepare(
    "SELECT * FROM PLAYLIST"
    );
    res.json(stmt.all());
    });
    app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");

});

app.post("/playlists", (req, res) => {
    const { name } = req.body;
    if (!name) {
    return res.status(400).json({ error: "name is required and ID are required" });
    }
    const stmt = db.prepare("INSERT INTO Playlist (Name) VALUES (?)");
    const result = stmt.run(name);
    res.status(201).json({
    id: Number(result.lastInsertRowid),
    name: name,
    });
});

app.delete("/playlists/:id", (req, res) => {
    const stmt = db.prepare("DELETE FROM Playlist WHERE PlaylistId = ?");
    const result = stmt.run(req.params.id);
    if (result.changes === 0) {
    return res.status(404).json({ error: "Playlist not found" });
    }else{
        console.log("Playlist deleted")
    }
    res.json({ message: "Playlist deleted" });
});



app.get('/invoices', (req, res) => {

    const stmt = db.prepare(
    "SELECT * FROM INVOICE"
    );
    res.json(stmt.all());
    });
    app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");

});

app.get('/invoices/stats', (req, res) => {
    const stmt = db.prepare("SELECT INVOICES FROM INVOICES"

    )

});

