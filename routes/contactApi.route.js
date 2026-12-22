import express from "express";
const router = express.Router()

import { home, getSingleUser, createUser, updateUser, deleteUser, sendingDataToApi } from "../controller/contactApi.controller.js";


router.get('/', home)
router.get('/single-user/:id', getSingleUser)
router.post('/create-user', createUser)
router.put('/update-user/:id', updateUser)
router.delete('/delete-user/:del_id', deleteUser)

router.get('/sending-data-to-api', sendingDataToApi)

export default router



