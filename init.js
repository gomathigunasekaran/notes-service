const pool = require("./pool")
const dotenv = require("dotenv")

dotenv.config()

const createTables = async() => {

    try{

        await pool.connect({
            host: process.env.POSTGRES_HOSTNAME,
            port:  process.env.POSTGRES_PORT,
            database:  process.env.DATABASE_NAME,
            user:  process.env.POSTGRES_USERNAME,
            password:  process.env.POSTGRES_PASSWORD
      })

        await pool.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"');

        await pool.query(`CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY DEFAULT uuid_generate_v1(),
            email TEXT,
            password_hash TEXT,
            created_at TIMESTAMP WITH TIME ZONE
        )`);

        await pool.query(`CREATE TABLE IF NOT EXISTS notes (
            id TEXT,
            user_id TEXT UNIQUE,
            title TEXT,
            content TEXT,
            created_at TIMESTAMP WITH TIME ZONE,
            CONSTRAINT unique_user_id FOREIGN KEY(user_id) REFERENCES users(id)
        )`);

        console.log('TABLES CREATED SUCCESSFULLY!')
    }
    catch(e) {

    console.log('ERROR CREATING TABLES!',e)

    }


}


createTables()