import {Router} from 'express'
import bcrypt from 'bcrypt'
import { db } from '../db/index.js';
import { users } from '../db/schema.js';
import { eq } from "drizzle-orm";
import jwt from 'jsonwebtoken'


const router = Router();

router.post('/signup', async (req, res) => {
    try{
        const {name, email, password} = req.body

        // hasha lösenordet

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await db
        .insert(users)
        .values({
            name,
            email,
            password: hashedPassword
        })
        .returning({
            id: users.id,
            name: users.name,
            email: users.email

        })

        res.status(201).json(newUser[0])
        
    }
    catch (err){
        console.error(err)
        res.status(500).json({message: "Signup failed."})
    }
})

router.post('/signin', async (req, res) => {
    const {username, password} = req.body;

    if(!username || !password){
        return res.status(400).json({error: "Username or password missing."})
    }

    try{
        const [user] = await db
        .select()
        .from(users)
        .where(eq(users.name, username))

        if(!user){
            return res.status(401).json({error: "Invalid credentials"})
        }

        const validPassword = await bcrypt.compare(password, user.password)

        if(!validPassword){
            return res.status(401).json({error: "Invalid credentials"})
        }

        // payload för JWT

        const payload = {id: user.id, name: user.name}

        // skapa token

        const token = jwt.sign(payload, process.env.JWT_SECRET!, {expiresIn: "1h"})

        // skicka tillbaka token till frontend

        res.status(200).json({token, user: {id: user.id, name: user.name, email: user.email}})

        
    }

    catch(err){
        console.error(err)
        res.status(500).json({error: "SignIn not successful"})
    }
})

export default router;
