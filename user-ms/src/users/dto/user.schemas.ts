import * as Joi from "joi"

export const createUserSchema = Joi.object({
    name: Joi.string().min(2).max(20).required().messages({
        'string.min': "El nombre no puede tener minimo 2 letras",
        'string.max': "El nombre no  puede tener mas de 20 letras",
        'any.required': "el nombre es requerido"
    }),

    
    email: Joi.string().email().required().messages({
        'string.email': 'El email no tiene un formato válido',
        'any.required': 'El email es requerido',
    }),

    password: Joi.string().min(6).max(100).required().messages({
        'string.min': 'La contraseña debe tener al menos 6 caracteres',
        'any.required': 'La contraseña es requerida',
    }),
});

export const updateUserSchema = Joi.object({
    id: Joi.number().required().messages({
        'any.required': 'El id es requerido',
    }),

    name: Joi.string().min(2).max(50).messages({
        'string.min': 'El nombre debe tener al menos 2 caracteres',
        'string.max': 'El nombre no puede superar los 50 caracteres',
    }),

    email: Joi.string().email().messages({
        'string.email': 'El email no tiene un formato válido',
    }),

    password: Joi.string().min(6).max(100).messages({
        'string.min': 'La contraseña debe tener al menos 6 caracteres',
    }),
});