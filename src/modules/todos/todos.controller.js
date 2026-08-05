import { createTask, getTaskByDate, priorityStatusUpdate, progressStatusUpdate, viewTaskDetail } from "./todos.service.js";


export const addTask = async (req, res, next) => {
    try {
        const { id } = req.user;
        const data = req.body
        const task = await createTask(id, data);
        return res.status(201).json({
            status: "success",
            message: "Task Created Successfully",
            data: task
        })
    } catch (error) {
        next(error)
    }

}


export const updateTask = async (req, res, next) => {
    try {
        const task = req.body;
        const taskId = req.params;
        const updatedTask = updateTask(taskId, task)
        return res.status(200).json({
            status: "success",
            message: "Task Updated Successfully",
            data: task
        })
    } catch (error) {
        next(error)
    }
}

export const getAllTask = async (req, res, next) => {
    try {
        const { id } = req.user;
        const pagingInfo = req.body;
        const { page, limit } = pagingInfo;
        const taskData = await taskHistory(page, limit, id)
        return res.status(200).json({
            status: "success",
            message: "Task History Fetched",
            data: taskData
        })
    } catch (error) {
        next(error)
    }

}


export const taskDetail = async (req, res, next) => {
    try {
        const { id } = req.params;
        const taskDetail = await viewTaskDetail(id)
        return res.status(200).json({
            status: "success",
            message: "Task Detail Fetched",
            data: taskDetail
        })

    } catch (error) {
        next(error)
    }
}

export const taskByDate = async (req, res, next) => {
    try {
        const { id } = req.user;
        const { date } = req.params;
        const tasks = await getTaskByDate(date, id)
        return res.status(200).json({
            status: "success",
            message: "Task Detail Fetched",
            data: tasks
        })

    } catch (error) {
        next(error)
    }
}

export const updatePriorityStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const { priority } = data;
        console.log(priority)
        const task = await priorityStatusUpdate(id, priority)
        return res.status(200).json({
            status: "success",
            message: "Task progress Updated Successfully",
            data: task
        })

    } catch (error) {
        next(error)
    }
}

export const updateProgressStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const data = req.body;
        const { status, reasonOfCancel } = data;
        console.log(status, reasonOfCancel)
        const task = await progressStatusUpdate(id, status, reasonOfCancel)
        return res.status(200).json({
            status: "success",
            message: "Task Priority Updated Successfully",
            data: task
        })

    } catch (error) {
        next(error)
    }
}

export const addTaskCancelledReason = async (req, res, next) => {
    try {
        const { id } = req.params;
        const cancelledReason = req.body;
        const task = await priorityStatusUpdate(id, cancelledReason)
        return res.status(200).json({
            status: "success",
            message: "Task Priority Updated Successfully",
            data: task
        })

    } catch (error) {
        next(error)
    }

}