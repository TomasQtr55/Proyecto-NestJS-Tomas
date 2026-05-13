import * as dotenv from 'dotenv';
import * as Joi from 'joi'

dotenv.config()

interface EnvVars {
    PORT: number,
    HOST: string,
    TCP_PORT: number
    GATEWAY_HOST: string,
    GATEWAY_PORT: number,
    DATABASE_URL: string
}

const envsSchema = Joi
.object({
    PORT: Joi.number().required(),
    HOST: Joi.string().required(),
    TCP_PORT: Joi.number().required(),
    GATEWAY_HOST: Joi.string().required(),
    GATEWAY_PORT: Joi.number().required(),
    DATABASE_URL: Joi.string().required()
})
.unknown(true)

const {error, value} = envsSchema.validate(process.env);

if (error) throw new Error('Config validation error' + error.message);

const envVars: EnvVars = value;

export const envs = {
    PORT: envVars.PORT,
    HOST: envVars.HOST,
    TCP_PORT: envVars.TCP_PORT,
    GATEWAY_HOST: envVars.GATEWAY_HOST,
    GATEWAY_PORT: envVars.GATEWAY_PORT,
    DATABASE_URL: envVars.DATABASE_URL
};