import { Router } from "express";
import {
    createEvent,
    deleteEvent,
    getAllEvents,
    getEventById,
    registerForEvent,
    updateEvent,
} from "../controllers/eventController";

import { authenticate } from "../middleware/authMiddleware";
import { authorizeAdmin } from "../middleware/role.middleware";

const router = Router();

/**
 * @openapi
 * /api/v1/events:
 *   get:
 *     summary: Get all events
 *     description: Retrieve events with filtering, sorting, and pagination
 *     tags: [Events]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Filter events by name
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *         description: Filter events by location
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           example: date
 *         description: Sort events by date
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *         description: Number of results per page
 *     responses:
 *       '200':
 *         description: A list of events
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
 *                   location:
 *                     type: string
 *                   artistId:
 *                     type: string
 */
router.get("/", getAllEvents);

/**
 * @openapi
 * /api/v1/events/{id}:
 *   get:
 *     summary: Get event by ID
 *     tags: [Events]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Event found
 *       '404':
 *         description: Event not found
 */
router.get("/:id", getEventById);

/**
 * @openapi
 * /api/v1/events:
 *   post:
 *     summary: Create a new event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               location:
 *                 type: string
 *               artistId:
 *                 type: string
 *     responses:
 *       '201':
 *         description: Event created successfully
 *       '400':
 *         description: Invalid event data
 */
router.post("/", authenticate, authorizeAdmin, createEvent);

/**
 * @openapi
 * /api/v1/events/{id}:
 *   put:
 *     summary: Update an existing event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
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
 *               location:
 *                 type: string
 *               artistId:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Event updated successfully
 *       '404':
 *         description: Event not found
 */
router.put("/:id", authenticate, authorizeAdmin, updateEvent);

/**
 * @openapi
 * /api/v1/events/{id}:
 *   delete:
 *     summary: Delete an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '204':
 *         description: Event deleted successfully
 *       '404':
 *         description: Event not found
 */
router.delete("/:id", authenticate, authorizeAdmin, deleteEvent);

/**
 * @openapi
 * /api/v1/events/{id}/register:
 *   post:
 *     summary: Register for an event
 *     tags: [Events]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Registration successful
 *       '404':
 *         description: Event not found
 */
router.post("/:id/register", registerForEvent);

export default router;
