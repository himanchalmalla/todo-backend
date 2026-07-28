// Schema For User

import mongoose from 'mongoose';
import { Gender } from '../../common/enums/gender.enum.js';

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    dateOfBirth: {
        type: Date,
        required: true
    },
    gender: {
        type: String,
        enum: Object.values(Gender),
        required: true
    },
    interests: {
        type: [String],
        required: true
    },
    job: {
        type: String,
        required: true
    },
    profileImage: {
        type: String,
        required: false
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true,
        select: false
    }
});

export default mongoose.model('User', userSchema);