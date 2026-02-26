import pkg from 'pg'

const {Pool} = pkg

const pool = new Pool(
    {
        connectionString: process.env.DATABASE_URL
    }
)

console.log("PASSWORD:", process.env.DB_PASSWORD);

pool.connect()
  .then(client => {
    console.log("Databasen är ansluten!");
    client.release(); // frigör klienten igen
  })
  .catch(err => {
    console.error("Fel vid anslutning:", err);
  });

  export default pool;