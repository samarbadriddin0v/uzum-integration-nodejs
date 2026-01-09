const Joi = require('joi');

const userValidation = (data) => {
  const schema = Joi.object({
    fullName: Joi.string()
      .min(3)
      .max(100)
      .required()
      .messages({
        'string.empty': 'ism kiritilishi shart',
        'string.min': 'Ism kamida 3 ta harfdan iborat bo‘lsin',
        'any.required': 'Ism kiritilishi shart'
      })
  });

  return schema.validate(data);
};

module.exports = { userValidation };