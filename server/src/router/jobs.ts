import { Router } from "express";
import { db } from "../db/index.js"; 
import { jobs } from "../db/schema.js"; 
import type { Request, Response } from "express";
import { eq, and } from "drizzle-orm";

const router = Router();

// GET alla jobb

router.get("/", async (req: Request, res: Response) => {

    try {

        const userId = (req as any).user.id;
        const allJobs = await db.select()
        .from(jobs)
        .where(eq(jobs.user_id, userId));
        res.status(200).json(allJobs)
    }
    catch (err){
        console.error(err)
        res.status(500).json({message: "Error when fetching jobs"})
    }
})

// GET ett specifikt jobb

router.get("/:id", async (req: Request, res: Response) => {
    const {id} = req.params;

    try {
        const job = await db.select().from(jobs).where(eq(jobs.id, (Number(id))))
        if(job.length === 0) return res.status(404).json({message: "No jobs found"})
            res.status(200).json(job[0])
    }
    catch(err){
        console.error(err)
        res.status(500).json({message: "Error when fetching job"})
    }
})

// POST skapa ett jobb

router.post("/", async (req: Request, res: Response) => {
    try{
        console.log(req.path)
        const {job_title, job_employer, city, user_id} = req.body;

        const userId = (req as any).user.id

        if(!job_title || !job_employer || !city){
            return res.status(400).json({error: "Job title, city or employer are missing."})
        }

        const [newJob] = await db
        .insert(jobs)
        .values({
            job_title,
            job_employer,
            city,
            user_id : userId
        })
        .returning()

        res.status(201).json(newJob)
    }

    catch (err){
        console.error(err)
        res.status(500).json({error: "Something went wrong"})
    }
})

// PUT uppdatera alla fält för ett jobb

router.put("/:id", async (req: Request, res: Response) => {

    try{
        const id = Number(req.params.id)
         const {job_title, job_employer, user_id} = req.body;

         const userId = (req as any).user.id


    if (!job_title || !job_employer) {
      return res.status(400).json({ error: "Job title or employer are missing." });
    }

    const [updatedJob] = await db
    .update(jobs)
    .set({
        job_title,
        job_employer,
        
    })
    .where(
        and(eq(jobs.id, Number(id)),
    eq(jobs.user_id, userId))
    )
    .returning()

    if (!updatedJob) {
      return res.status(404).json({ error: "Job not found." });
    }

    res.status(200).json(updatedJob)

    }

    catch(err){
        console.error(err)
        res.status(500).json({error: "Something went wrong"})

    }
})

// PATCH uppdatera endast ett fält

router.patch("/jobs/:id", async (req: Request, res: Response) => {

    try{
        const id = Number(req.params.id)
        const {job_title, job_employer, user_id} = req.body

        // Skapa tomt objekt och fyll det med det värdet som har uppdaterats

        const updateFields: Partial<typeof req.body> = {}

        if(job_title !== undefined) updateFields.job_title = job_title;
        if(job_employer !== undefined) updateFields.job_employer = job_employer;
        if(user_id !== undefined) updateFields.user_id = user_id

        if(Object.keys(updateFields).length === 0){
            return res.status(400).json({error: "No fields to update"})
        }

        const [updatedJob] = await db
        .update(jobs)
        .set(updateFields).where(eq(jobs.id, Number(id)))
        .returning()

        
        if (!updatedJob) {
        return res.status(404).json({ error: "Job not found." });
    }

    res.status(200).json(updatedJob)
    }
    catch (err){
        console.error(err)
        res.status(500).json({error: "Something went wrong"})

    }
})

// DELETE 

router.delete("/jobs/:id", async (req: Request, res: Response) => {

    try{
        const jobId = Number(req.params.id)
        const userId = (req as any).user.id;

        const deletedCount = await db
        .delete(jobs)
        .where(
            and(
                eq(jobs.id, Number(jobId)),
        eq(jobs.user_id, userId))
        )
        .returning()

        if (deletedCount.length === 0) {
        return res.status(404).json({ error: "Job not found." });
    }

    res.status(200).json({message: "Job deleted successfully!"})
    }

    catch(err){
        console.error(err)
        res.status(500).json({error: "Something went wrong"})

    }
})

export default router