import { z } from "zod";
import { Gender } from "../../common/enums/gender.enum.js";

export const registerUserValidation = z.object({
    firstName: z.string().min(2, "First name must be at least 2 characters long").max(20),
    lastName: z.string().min(2, "Last name must be at least 2 characters long").max(20),
    dateOfBirth: z.coerce.date({
        required_error: 'Date of birth is required',
        invalid_type_error: 'Date of birth must be a date'
    }),
    gender: z.enum(Object.values(Gender), { required_error: 'Gender is required' }),
    interests: z.array(z.string()).min(1, "At least one interest is required"),
    profileImage: z.string().optional(),
    job: z.string().min(2, "Job must be at least 2 characters long").max(20),
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters long").max(20),
});