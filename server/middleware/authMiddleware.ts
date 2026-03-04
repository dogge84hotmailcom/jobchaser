import type {Request, Response, NextFunction} from 'express'
import jwt from 'jsonwebtoken'

export const authMiddleWare = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers.authorization

    if(!authHeader){
        return res.status(401).json({error: "No token provided"})
    }

    // Checka om formatet är av "bearer token"

    if(!authHeader.startsWith("Bearer ")){
       return res.status(401).json({error: "Invalid token format"})
    }

    // Plockar ut själva token, raden som kommer efter Bearer

    const token = authHeader.split(" ")[1]

    if(!token){
        return res.status(401).json({error: "Token missing"})
    }

    // Verifiera token med JWT

    try{
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!
        );

        // Spara användarinfo på requesten så att man kan komma åt den senare

        (req as any).user = decoded

        next();
}
    
    catch(err){
        return res.status(401).json({error: "Invalid or expired token"})
    }
}

    

    