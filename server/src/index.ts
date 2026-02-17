import express from 'express'
import type {Request, Response} from 'express'
import './db.js'
import pool from './db.js'

const port = 3000;

const app = express();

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


app.listen(port, ()=> {
    console.log("Server körs på port 3000 för jobchaser")
})

createUserTable()