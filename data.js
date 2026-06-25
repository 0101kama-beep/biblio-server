// import express from "express";
// import PG, { Pool } from "pg";
// const app = express();
// app.use(express.json());
// const main = async () => {
//     try{
//   const pool = new Pool({
//     password: "12345",
//     user: "dev",
//     database: "sportsdb",
//     host: "localhost",
//     port: 3004,
//   });
//   const db = pool
//     .connect()
//     .then(() => {
//       console.log("db is connect");
//     })
//     .catch(() => {
//       console.log("oups is not connect ");
//     });
// } ;

// main();

// app.post("/livres", (req, res, next) => {
//   res.status(200).send("Hello World!");
// });

// app.listen(5020, () => console.log("this app is listning on port 5020"));
//   }
import express from "express";
import { Pool } from "pg";
const app = express();
app.use(express.json());
const main = async () => {
  try {
    const pool = new Pool({
      password: "12345",
      user: "dev",
      database: "sportsdb",
      host: "localhost",
      port: 3004,
    });
    const db = await pool.connect();
    console.log("DB is Connected");

    const createTableBooks = `CREATE TABLE IF NOT EXISTS livres (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    author_name VARCHAR(100),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`;

    await db.query(createTableBooks);

    app.post("/livres", async (req, res) => {
      try {
        const { name, isAvailable, authorName } = req.body;
        const insertQuery = `INSERT INTO livres (name, author_name, is_available)
                                      VALUES ($1,$2,$3); `;

        db.query(insertQuery, [name, authorName, isAvailable]);
        res.status(201).json({ message: "The Book has been created " });
      } catch (_err) {
        console.log(_err);
        res
          .status(403)
          .json({
            error: "Error Occurd please provide all information needed ",
          });
      }
    });

    app.listen(5020, () => console.log("This app is listning on port 5020"));
  } catch (error) {
    console.log("Oups something went wrong!");
  }
};

main();
