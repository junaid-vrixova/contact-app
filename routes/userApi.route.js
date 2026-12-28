import express from 'express'
const postgresRoute = express.Router()
import { getUserFromPostgres, showSingleUser, addUserToPostgres, storeUserToPostgres, editUserToPostgres, updateUserToPostgres, deleteUserToPostgres, testFlash } from '../controller/userApi.controller.js'

postgresRoute.get('/get-user', getUserFromPostgres)
postgresRoute.get('/get-user/:sid', showSingleUser)
postgresRoute.get('/add-user', addUserToPostgres)
postgresRoute.post('/store-user', storeUserToPostgres)
postgresRoute.get('/edit-user/:eid', editUserToPostgres)
postgresRoute.post('/update-user/:uid', updateUserToPostgres)
postgresRoute.get('/delete-user/:did', deleteUserToPostgres)
postgresRoute.get("/test-flash", testFlash);

export default postgresRoute