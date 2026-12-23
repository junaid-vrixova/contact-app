import express from 'express'
const postgresRoute = express.Router()
import { getUserFromPostgres, addUserToPostgres, storeUserToPostgres } from '../controller/userApi.controller.js'



postgresRoute.get('/get-user', getUserFromPostgres)
postgresRoute.get('/add-user', addUserToPostgres)
postgresRoute.post('/store-user', storeUserToPostgres)

export default postgresRoute