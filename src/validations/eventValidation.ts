import Joi from "joi";

export const eventSchema = Joi.object({
    name: Joi.string().required(),
    date: Joi.string().required(),
    location: Joi.string().required(),
    capacity: Joi.number().required(),
    artistId: Joi.string().required(),
    description: Joi.string().optional(),
});