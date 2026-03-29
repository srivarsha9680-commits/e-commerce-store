import express from 'express'
import { processOrder, getOrder } from '../controllers/orderController.js'

const router = express.Router()

router.post('/', processOrder)
router.get('/:id', getOrder)

export default router
