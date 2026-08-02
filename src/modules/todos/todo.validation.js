import { z } from "zod";

export const createTaskSchema = z.object({
    taskName: z.string().trim().min(1, "Task name is required").min(3, "Enter valid task name"),
    taskDescription: z.string().trim(1, 'Task Description is required').min(3, "Enter Valid task Description"),
    taskDate: z.string().trim().pipe(
        z.coerce.date({
            required_error: "Task Date is Required",
            invalid_type_error: "Please enter valid task date"
        })
    ).refine((date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date >= today;
    }, {
        message: "Task date cannot be in Past"
    }),
    taskPriority: z.string().min(1, "Task priority is required"),
    remarks: z.string().trim().optional(),
    taskStatus: z.string().trim().optional(),
    isCancelled: z.string().trim().optional(),
    cancelledAt: z.string().trim().optional(),
    reasonOfCancel: z.string().trim().optional()
})