import { Router } from "express";
import {
    createArtist,
    deleteArtist,
    getAllArtists,
    getArtistById,
    updateArtist,
} from "../controllers/artistController";

const router = Router();

/**
 * @openapi
 * /api/v1/artists:
 *   get:
 *     summary: Get all artists
 *     tags: [Artists]
 *     responses:
 *       '200':
 *         description: A list of artists
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   genre:
 *                     type: string
 */
router.get("/", getAllArtists);

/**
 * @openapi
 * /api/v1/artists/{id}:
 *   get:
 *     summary: Get artist by ID
 *     tags: [Artists]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Artist found
 *       '404':
 *         description: Artist not found
 */
router.get("/:id", getArtistById);

/**
 * @openapi
 * /api/v1/artists:
 *   post:
 *     summary: Create a new artist
 *     tags: [Artists]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               genre:
 *                 type: string
 *               bio:
 *                 type: string
 *     responses:
 *       '201':
 *         description: Artist created successfully
 *       '400':
 *         description: Invalid artist data
 */
router.post("/", createArtist);

/**
 * @openapi
 * /api/v1/artists/{id}:
 *   put:
 *     summary: Update an artist
 *     tags: [Artists]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               genre:
 *                 type: string
 *               bio:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Artist updated successfully
 *       '404':
 *         description: Artist not found
 */
router.put("/:id", updateArtist);

/**
 * @openapi
 * /api/v1/artists/{id}:
 *   delete:
 *     summary: Delete an artist
 *     tags: [Artists]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '204':
 *         description: Artist deleted successfully
 *       '404':
 *         description: Artist not found
 */
router.delete("/:id", deleteArtist);

export default router;
