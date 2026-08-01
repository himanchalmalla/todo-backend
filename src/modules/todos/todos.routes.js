import express from 'express'
import { addTask, addTaskCancelledReason, getTask, updatePriorityStatus, updateProgressStatus, updateTask, viewTask } from './todos.controller';

const router = express.Router();


router.post('/add', addTask);

router.put('/update', updateTask);

router.get('/view', getTask);

router.get('/view/:id', viewTask);

router.put('/update/priority-status', updatePriorityStatus);

router.patch('/update/task-progress', updateProgressStatus);

router.patch('/add/task-cancelled-reason', addTaskCancelledReason);