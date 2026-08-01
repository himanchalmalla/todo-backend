import { NotFoundError } from "../../common/errors/NotFoundError.js"
import { create, get, getByDate, getDetail, update } from "../../data/todo/task.repository.js"
import { findUserById } from "../../data/user/user.repository.js"

export const createTask = async (userId, task) => {
    const user = await findUserById(userId)
    if (!user) return NotFoundError("User not found")
    const payload = {
        ...task, userId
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

export const taskHistory = async (userId) => {
    return await get(userId)
}


export const viewTaskDetail = async (taskId) => {
    return await getDetail(taskId)
}

export const viewTaskByDate = async (date, userId) => {
    return await getByDate(taskId, userId)
}

export const updatePriorityStatus = (taskId, userId, priority) => {
    const task = await getDetail(taskId)
    if (!task) throw new NotFoundError("Task Not Found");
    const payload = {
        ...task,
        taskPriority: priority
    }
    return await update(taskId, task)
}

export const updateProgressStatus = async (taskId, userId, status) => {
    const task = await getDetail(taskId)
    if (!task) throw new NotFoundError("Task Not Found");

    const payload = {
        taskStatus: status,

    }

    if (status === "COMPLETED") {
        payload.completedAt = new Date();
    }
    if (status === "CANCELLED") {
        payload.isCancelled = true,
            payload.cancelledAt = new Date();
    }

    return await update(taskId, task)
}

export const addTaskCancelledReason = (taskId, reason) => {
    const task = await getDetail(taskId)
    if (!task) throw new NotFoundError("Task Not Found");
    const payload = {
        reasonOfCancel: reason
    }
    return await update(taskId, task)

}