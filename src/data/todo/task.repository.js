import Task from "./task.model.js"

export const create = async (task) => await Task.create(task);

export const update = async (id, task) => await Task.findByIdAndUpdate(id, task, { new: true });

export const get = async (page, limit, userId) => {
    const skip = (page - 1) * limit;
    const filter = { userId }
    const [task, taskCount] = await Promise.all([
        Task.find(filter).sort({ taskDate: -1 }).skip(skip).limit(limit),
        Task.countDocuments(filter)
    ]);

    return {
        task,
        pagination: {
            page,
            limit,
            taskCount,
            totalPages: Math.ceil(taskCount / limit)
        }
    }

}

export const getByDate = async (date, userId) => {
    const startDate = new Date(date)
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(date)
    endDate.setHours(23, 59, 59, 999);

    const filter = {
        userId,
        taskDate: {
            $gte: startDate,
            $lte: endDate
        },
    }
    return Task.find(filter).sort({ taskPriority: -1 })
}

export const getDetail = async (id) => await Task.findById(id);