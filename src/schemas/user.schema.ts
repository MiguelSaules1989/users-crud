import z from 'zod';
export const userSchema = z.object({
	email: z.string(),
	password: z.string().min(6),
	first_name: z.string().min(2),
	last_name: z.string().min(2),
	birthday: z.string(),
	image_url: z.string(),
});
export type FormValues = z.infer<typeof userSchema>;
export type UserFormValues = Omit<FormValues, 'birthday'> & {
	birthday: Date;
};
export type UserFormDefaultValues = Partial<{
	email: string;
	password: string;
	first_name: string;
	last_name: string;
	birthday: string | Date;
	image_url: string;
}>;
