import pkg from 'pg'

const {Pool} = pkg

const pool = new Pool(
    {
        host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'Murray1987!', 
  database: 'jobchaser'
    }
)

pool.connect()
  .then(client => {
    console.log("Databasen är ansluten!");
    client.release(); // frigör klienten igen
  })
  .catch(err => {
    console.error("Fel vid anslutning:", err);
  });

  export default pool;