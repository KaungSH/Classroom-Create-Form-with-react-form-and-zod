import { z } from "zod";
import { MARK_VISIBILITY_VALUES } from "../types/classroom";

export const createClassroomSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Classroom Name cannot be empty')
    .max(45, 'Classroom Name must be less than 45 characters'),
  subject: z
    .string()
    .trim()
    .min(1, 'Subject cannot be empty')
    .max(45, 'Subject must be less than 45 characters'),
  description: z.string(),
  markVisibility: z.enum(MARK_VISIBILITY_VALUES),
  bannerPart: z
    .custom<File | undefined>(
      (file) => file === undefined || (file instanceof File && file.type.startsWith('image/')),
      'Please select a valid image file.'
    )
    .optional(),
});

export type CreateClassroomFormValues = z.infer<typeof createClassroomSchema>;