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
        // import express from "express";
        // import { Pool } from "pg";
        // const app = express();
        // app.use(express.json());
        // const main = async () => {
        // try {
        //     const pool = new Pool({
        //     password: "12345",
        //     user: "dev",
        //     database: "sportsdb",
        //     host: "localhost",
        //     port: 3004,
        //     });
        //     const db = await pool.connect();
        //     console.log("DB is Connected");

        //     const createTableBooks = `CREATE TABLE IF NOT EXISTS livres (
        //     id SERIAL PRIMARY KEY,
        //     name VARCHAR(50) NOT NULL,
        //     author_name VARCHAR(100),
        //     is_available BOOLEAN DEFAULT TRUE,
        //     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        // );`;

        //     await db.query(createTableBooks);

        //     app.post("/livres", async (req, res) => {
        //     try {
        //         const { name, isAvailable, authorName } = req.body;
        //         const insertQuery = `INSERT INTO livres (name, author_name, is_available)
        //                                     VALUES ($1,$2,$3); `;

        //         db.query(insertQuery, [name, authorName, isAvailable]);
        //         res.status(201).json({ message: "The Book has been created " });
        //     } catch (_err) {
        //         console.log(_err);
        //         res
        //         .status(403)
        //         .json({
        //             error: "Error Occurd please provide all information needed ",
        //         });
        //     }
        //     });

        //     app.listen(5020, () => console.log("This app is listning on port 5020"));
        // } catch (error) {
        //     console.log("Oups something went wrong!");
        // }
        // };

        // main();

import express from "express";
import { Pool } from "pg";

const app = express();

app.use(express.json());//KYKHLINA N9RAW JSON LI JAY MN POSTMAN 

const pool = new Pool({
  user: "dev",
  password: "12345",
  database: "sportsdb",
  host: "localhost",
  port: 5432,
});

const main = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS livres (
        id SERIAL PRIMARY KEY,
        titre VARCHAR(100) NOT NULL,
        auteur VARCHAR(100) NOT NULL,
        categorie VARCHAR(50),
        disponible BOOLEAN DEFAULT true
      );
    `);

    console.log("Table livres créée");

    
    app.post("/livres", async (req, res) => {
      try {
        const { titre, auteur, categorie, disponible } = req.body;

        await pool.query(
          `INSERT INTO livres (titre, auteur, categorie, disponible)
           VALUES ($1, $2, $3, $4)`,
          [titre, auteur, categorie, disponible]
        );

        res.status(201).json({
          message: "Livre ajouté"
        });
      } catch (error) {
        res.status(400).json({
          error: error.message
        });
      }
    });

   
    app.get("/livres", async (req, res) => {
      try {
        const result = await pool.query(
          "SELECT * FROM livres ORDER BY id"
        );

        res.status(200).json(result.rows);
      } catch (error) {
        res.status(500).json({
          error: error.message
        });
      }
    });

    app.get("/livres/:id", async (req, res) => {
      try {
        const { id } = req.params;

        const result = await pool.query(
          "SELECT * FROM livres WHERE id = $1",
          [id]
        );

        if (result.rows.length === 0) {
          return res.status(404).json({
            message: "Livre introuvable"
          });
        }

        res.status(200).json(result.rows[0]);
      } catch (error) {
        res.status(500).json({
          error: error.message
        });
      }
    });

    
    app.put("/livres/:id", async (req, res) => {
      try {
        const { id } = req.params;
        const { titre, auteur, categorie, disponible } = req.body;

        const result = await pool.query(
          `UPDATE livres
           SET titre = $1,
               auteur = $2,
               categorie = $3,
               disponible = $4
           WHERE id = $5
           RETURNING *`,
          [titre, auteur, categorie, disponible, id]
        );

        if (result.rows.length === 0) {
          return res.status(404).json({
            message: "Livre introuvable"
          });
        }

        res.status(200).json({
          message: "Livre modifié",
          livre: result.rows[0]
        });
      } catch (error) {
        res.status(500).json({
          error: error.message
        });
      }
    });

   
    app.delete("/livres/:id", async (req, res) => {
      try {
        const { id } = req.params;

        const result = await pool.query(
          "DELETE FROM livres WHERE id = $1 RETURNING *",
          [id]
        );

        if (result.rows.length === 0) {
          return res.status(404).json({
            message: "Livre introuvable"
          });
        }

        res.status(200).json({
          message: "Livre supprimé"
        });
      } catch (error) {
        res.status(500).json({
          error: error.message
        });
      }
    });

    app.listen(5020, () => {
      console.log("Server running on port 5020");
    });

  } catch (error) {
    console.log(error);
  }
};

main();