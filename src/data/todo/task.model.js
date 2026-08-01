import mongoose from "mongoose";
import userModel from "../user/user.model";


const taskSchema = new mongoose.Schema({

    userId: {
        ref: userModel,
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },

    taskName: {
        type: String,
        required: true
    },

    taskDescription: {
        type: String,
        required: true
    },

    taskDate: {
        type: Date,
        required: true
    },
    taskPriority: {
        type: String,
        enum: ["LOW", "MEDIUM", "HIGH"],
        required: true
    },

    taskStatus: {
        type: String,
        enum: ["PENDING", "IN_PROGRESS", "COMPLETED", "CANCELLED"],
        required: true
    },

    completedAt: {
        type: Date,
        required: false
    },

    isCancelled: {
        type: Boolean,
        default: false,
        required: false
    },
    cancelledAt: {
        type: Date,
        required: () => this.isCancelled && this.taskStatus === "CANCELLED",
    },
    reasonOfCancel: {
        type: String,
        required: () => this.isCancelled && this.taskStatus === "CANCELLED",
        trim: true,
    },


})

export default mongoose.model('Task', taskSchema);