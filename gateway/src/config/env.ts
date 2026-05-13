import * as Joi from 'joi'
import * as dotenv from 'dotenv'

dotenv.config()

interface EnvVars {
    PORT: number;
    USER_MS_HOST: string;
    USER_MS_PORT: number;
}

const envsSchema = Joi
.object({
    PORT: Joi.number().required(),
    USER_MS_HOST: Joi.string().required(),
    USER_MS_PORT: Joi.number().required()
})
.unknown(true)

const {error, value} = envsSchema.validate(process.env);

if (error) throw new Error(`Las validaciones no fueron confirmadas: ${error.message}`);

const envVars : EnvVars = value;

export const envs = {
    PORT: envVars.PORT,
    USER_MS_HOST: envVars.USER_MS_HOST,
    USER_MS_PORT: envVars.USER_MS_PORT
};
