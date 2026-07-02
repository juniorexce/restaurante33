import { Router } from 'express';
import { submitContact, getMessages } from '../controllers/contactController.js';

const router = Router();

router.get('/', getMessages);
router.post('/', submitContact);

export default router;
