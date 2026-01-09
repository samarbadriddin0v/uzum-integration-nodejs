const Joi = require('joi');

const validateTransaction = (data) => {
    const schema = Joi.object({
        id: Joi.string().required(),
        user: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(), 
        product: Joi.string().regex(/^[0-9a-fA-F]{24}$/).required(),
        amount: Joi.number().min(1000).required(),
        provider: Joi.string().valid('payme', 'click', 'uzum').required(),
        state: Joi.number().valid(1, 2, -1, -2).optional(),
        reason: Joi.number().allow(null).optional()
    });

    return schema.validate(data);
};

module.exports = { validateTransaction };