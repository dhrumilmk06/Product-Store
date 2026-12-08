import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

const { PGHOST, PGPASSWORD, PGUSER, PGDATABASE } = process.env;

//create sql connection using our env variables

export const sql = neon(
    `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}?sslmode=require`
);

// this sql function we export is used as tagged templete literal, which allow us to write SQL queries safely

export default sql