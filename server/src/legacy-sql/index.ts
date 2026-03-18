// OBS - DENNA FIL ERSATTES MED DRIZZLE ORM

import 'dotenv/config'
import express from 'express'
import type {Request, Response} from 'express'
import './db.js'
import pool from './db.js'


const port = 3000;

const app = express();

app.get('/health', (req, res) => {
    res.json({status: "ok"})
})

async function createUserTable() {

    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                email VARCHAR(100) UNIQUE NOT NULL
            );
            `);
            console.log("Tabellen för users har skapats")
    }

    catch (error){

    }
}

async function createJobsTable() {

    try {

        await pool.query(`
            CREATE TABLE IF NOT EXISTS jobs(
            id SERIAL PRIMARY KEY,
            job_title VARCHAR(100) NOT NULL,
            job_employer VARCHAR(100) NOT NULL,
            user_id INTEGER REFERENCES users(id)
            )
            `);
            console.log("Tabellen för jobs har skapats")
    }

    catch (error){

    }
}

app.use(express.json());

// CREATE
app.post('/users', async (req, res) => {
  try {
    const { email } = req.body;

    const result = await pool.query(
      'INSERT INTO users (email) VALUES ($1) RETURNING *',
      [email]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Kunde inte skapa user' });
  }
});

// READ ALL
app.get('/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
   
    

     res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Kunde inte hämta users' });
  }
});

// READ ONE
app.get('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    if(result.rows.length === 0){
       return  res.status(404).json({error: "Kunde inte hitta denna användare"})
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Kunde inte hämta user' });
  }
});

// UPDATE
app.put('/users/:id', async (req, res) => {
  const { id } = req.params;
  const { email } = req.body;
  try {
    const result = await pool.query(
      'UPDATE users SET email = $1 WHERE id = $2 RETURNING *',
      [email, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Kunde inte uppdatera user' });
  }
});

// DELETE
app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM users WHERE id = $1', [id]);
    res.json({ message: 'User borttagen' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Kunde inte ta bort user' });
  }
});

app.post('/jobs', async (req, res) => {
    const {job_title, job_employer, user_id} = req.body

    try {
        const result = await pool.query(`
            INSERT INTO jobs (job_title, job_employer, user_id)
            VALUES ($1, $2, $3)
            RETURNING *;
            `,
            [job_title, job_employer, user_id]
        );
        res.status(201).json(result.rows[0])
    }

    catch (error){
        console.error(error)
        res.status(500).json({message: "Kunde inte skapa jobb"})
    }
})

app.get('/jobs', async (req, res) => {
    try{
        const result = await pool.query("SELECT * FROM jobs;");
        res.json(result.rows);
    }

    catch (error){
        res.status(500).json({message: "Kunde inte hämta alla jobb"});
    }
});

app.get('/jobs/:id', async (req, res) => {
    const {id} = req.params;

    try {
        const result = await pool.query(
            "SELECT * FROM jobs WHERE id = $1",
            [id] 
        );
        res.json(result.rows[0])
    }

    catch (error){
        res.status(500).json({message: "Kunde inte hämta det enskilda jobbet"})
    }
})

app.put('/jobs/:id', async (req, res) => {
    const {id} = req.params;
    const {job_title, job_employer} = req.body;

    try {
        const result = await pool.query(`
            UPDATE jobs
            SET job_title = $1,
            job_employer = $2
            WHERE id = $3
            RETURNING *;
            `,
            [job_title, job_employer, id]

        );

        res.json(result.rows[0])
    }

    catch (error){
        res.json(500).json({message: "Kunde inte uppdatera jobb"})
    }
})

app.delete('/jobs/:id', async (req,res) => {
    const {id} = req.params;

    try {
await pool.query("DELETE FROM jobs WHERE id = $1", [id]);
res.json({message: "Jobb borttaget"})
    }

    catch (error){
        res.status(500).json({message: "Kunde inte ta bort jobb"})
    }
})


app.listen(port, ()=> {
    console.log("Server körs på port 3000 för jobchaser")
})

createUserTable()
createJobsTable()