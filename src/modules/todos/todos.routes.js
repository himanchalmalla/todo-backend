import express from 'express'
import { addTask, addTaskCancelledReason, getAllTask, taskByDate, taskDetail, updatePriorityStatus, updateProgressStatus, updateTask } from './todos.controller.js';
import { validate } from '../../common/middleware/validate.middleware.js';
import { createTaskSchema } from './todo.validation.js';

const router = express.Router();


router.post('/add', validate(createTaskSchema), addTask);

router.put('/update/:id', validate(createTaskSchema), updateTask);

router.get('/history', getAllTask)

router.get('/:date', taskByDate);

router.get('/:id', taskDetail);

router.put('/priority-status/:id', updatePriorityStatus);

router.put('/task-progress/:id', updateProgressStatus);

router.put('/task-cancelled-reason/:id', addTaskCancelledReason);

export default router;