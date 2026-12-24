import express from 'express'
const postgresRoute = express.Router()
import { getUserFromPostgres, addUserToPostgres, storeUserToPostgres, editUserToPostgres, deleteUserToPostgres, testFlash } from '../controller/userApi.controller.js'


postgresRoute.get('/get-user', getUserFromPostgres)
postgresRoute.get('/add-user', addUserToPostgres)
postgresRoute.post('/store-user', storeUserToPostgres)
postgresRoute.get('/edit-user/:eid', editUserToPostgres)
postgresRoute.get('/delete-user/:did', deleteUserToPostgres)
postgresRoute.get("/test-flash", testFlash);

export default postgresRoute