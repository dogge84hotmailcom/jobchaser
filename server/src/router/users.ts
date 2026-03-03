import { Router } from "express";
import { db } from "../db/index.js"; 
import { users } from "../db/schema.js"; 
import type { Request, Response } from "express";
import { eq } from "drizzle-orm";


const router = Router();

// GET alla users

router.get("/", async (req: Request, res: Response) => {
    console.log("Fetching users, DB URL:", process.env.DATABASE_URL);
    try {
        const allUsers = await db.select().from(users);
        res.status(200).json(allUsers)
    }
    catch (err){
        console.error(err)
        res.status(500).json({message: "Error when fetching users"})
    }
})

// GET en specifik user

router.get("/:id", async (req: Request, res: Response) => {
    const {id} = req.params;

    try {
        const user = await db.select().from(users).where(eq(users.id, (Number(id))))
        if(user.length === 0) return res.status(404).json({message: "No user found"})
            res.status(200).json(user[0])
    }
    catch(err){
        console.error(err)
        res.status(500).json({message: "Error when fetching user"})
    }
})


router.post("/", async (req: Request, res: Response) => {
    try{
        const {name, email, password} = req.body;

        if(!email || !name || !password){
            return res.status(400).json({error: "Email info is missing."})
        }

        const [newUser] = await db
        .insert(users)
        .values({
            name,
            email,
            password
        })
        .returning()

        res.status(201).json(newUser)
    }

    catch (err){
        console.error(err)
        res.status(500).json({error: "Something went wrong"})
    }
})


router.delete("/:id", async (req: Request, res: Response) => {

    try{
        const id = Number(req.params.id)

        const deletedUser = await db
        .delete(users)
        .where(eq(users.id, Number(id)))
        .returning()

        if (deletedUser.length === 0) {
        return res.status(404).json({ error: "User not found." });
    }

    res.status(200).json({message: "User deleted successfully!"})
    }

    catch(err){
        console.error(err)
        res.status(500).json({error: "Something went wrong"})

    }
})

export default router
