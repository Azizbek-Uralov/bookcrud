import bookController from '../controller/book.controller.js';
import { Router } from 'express';

const bookRouter = new Router();

bookRouter
    .post('/', bookController.create)
    .get('/', bookController.findAll)
    .put('/:id', bookController.update)
    .get('/:id', bookController.findOne)
    .delete('/:id', bookController.findDelete)



export default bookRouter;