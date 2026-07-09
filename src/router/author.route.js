import controller from '../controller/author.controller.js';
import { Router } from 'express';

const router = Router()

router
    .post('/', controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .delete('/:id', controller.findDelete)
    .put('/:id', controller.update)


export default router;