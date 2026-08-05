import { ForbiddenError, NotFoundError } from '../../common/errors/index.js'
import { create, get, getByDate, getDetail, update } from "../../data/todo/task.repository.js"
import { findUserById } from "../../data/user/user.repository.js"

export const createTask = async (userId, task) => {
    const user = await findUserById(userId)
    if (!user) return NotFoundError("User not found")
    const payload = {
        ...task, userId, taskStatus: "PENDING"
    }
    const newTask = await create(payload)
    return newTask;
}


export const updateTask = async (taskId, task) => {
    const taskInfo = await getDetail(taskId);
    if (taskInfo) return NotFoundError("Task not found");

    const updatedTask = await update(taskId, task);
    return updateTask;
}

export const taskHistory = async (page, limit, userId) => {
    return await get(userId)
}


export const viewTaskDetail = async (taskId) => {
    return await getDetail(taskId)
}

export const getTaskByDate = async (date, userId) => {
    return await getByDate(date, userId)
}

export const priorityStatusUpdate = async (taskId, priority) => {
    const task = await getDetail(taskId)
    if (!task) throw new NotFoundError("Task Not Found");
    const payload = {
        taskPriority: priority
    }
    return await update(taskId, payload)
}

export const progressStatusUpdate = async (taskId, status, reasonOfCancel) => {
    const task = await getDetail(taskId)
    if (!task) throw new NotFoundError("Task Not Found");
    if (task.taskPriority === "CANCELLED" && priority !== "CANCELLED") throw new ForbiddenError("Task is already cancelled not allowed to update progress")
    if (task.taskPriority === "COMPLETED" && priority !== "COMPLETED") throw new ForbiddenError("Task is already completed not allowed to update progress")
    const payload = {
        taskStatus: status,

    }
    if (status === "COMPLETED") {
        payload.completedAt = new Date();
    }
    if (status === "CANCELLED") {
        payload.isCancelled = true,
            payload.reasonOfCancel = reasonOfCancel,
            payload.cancelledAt = new Date();
    }
    return await update(taskId, payload)
}

export const addTaskCancelledReason = async (taskId, reason) => {
    const task = await getDetail(taskId)
    if (!task) throw new NotFoundError("Task Not Found");
    const payload = {
        reasonOfCancel: reason
    }
    return await update(taskId, task)

}