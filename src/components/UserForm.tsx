import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
	userSchema,
	type FormValues,
	type UserFormDefaultValues,
	type UserFormValues,
} from '../schemas/user.schema';
interface UserFormProps {
	onSubmit: (v: UserFormValues) => void | Promise<void>;
	defaultValues?: UserFormDefaultValues;
}
export const UserForm = ({ onSubmit, defaultValues }: UserFormProps) => {
	const [showPassword, setShowPassword] = useState(false);
	const dv = useMemo(() => {
		if (!defaultValues) return undefined;
		const { birthday, ...rest } = defaultValues;
		let birthdayString: string | undefined;
		if (birthday) {
			if (typeof birthday === 'string') {
				birthdayString = birthday.slice(0, 10); // YYYY-MM-DD
			} else if (birthday instanceof Date) {
				birthdayString = birthday.toISOString().slice(0, 10);
			}
		}
		return {
			...rest,
			birthday: birthdayString,
		} as Partial<FormValues>;
	}, [defaultValues]);
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<FormValues>({
		resolver: zodResolver(userSchema),
		defaultValues: dv,
	});
	const onFormSubmit = (data: FormValues) => {
		const transformed: UserFormValues = {
			...data,
			birthday: new Date(data.birthday),
		};
		onSubmit(transformed);
	};
	const input =
		'w-full border rounded px-3 py-2 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none focus:ring-2 focus:ring-indigo-500';
	const label = 'text-sm font-medium text-slate-700 dark:text-slate-200';
	const err = 'text-red-500 text-xs';
	return (
		<form onSubmit={handleSubmit(onFormSubmit)} className="space-y-3">
			<div>
				<label className={label}>Email</label>
				<input
					{...register('email')}
					placeholder="email@example.com"
					className={input}
				/>
				{errors.email && <span className={err}>{errors.email.message}</span>}
			</div>
			<div>
				<label className={label}>Password</label>
				<div className="relative">
					<input
						type={showPassword ? 'text' : 'password'}
						{...register('password')}
						placeholder="******"
						className={input}
					/>
					<button
						type="button"
						onClick={() => setShowPassword(!showPassword)}
						className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
					>
						{showPassword ? (
							<svg
								className="w-5 h-5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L8.464 8.464M9.878 9.878L12 12m0 0l2.122-2.122M12 12l2.122 2.122m-2.12-2.122v2.122"
								/>
							</svg>
						) : (
							<svg
								className="w-5 h-5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
								/>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
								/>
							</svg>
						)}
					</button>
				</div>
				{errors.password && (
					<span className={err}>{errors.password.message}</span>
				)}
			</div>
			<div className="grid grid-cols-2 gap-3">
				<div>
					<label className={label}>Nombre</label>
					<input {...register('first_name')} className={input} />
					{errors.first_name && (
						<span className={err}>{errors.first_name.message}</span>
					)}
				</div>
				<div>
					<label className={label}>Apellido</label>
					<input {...register('last_name')} className={input} />
					{errors.last_name && (
						<span className={err}>{errors.last_name.message}</span>
					)}
				</div>
			</div>
			<div>
				<label className={label}>Cumpleaños</label>
				<input type="date" {...register('birthday')} className={input} />
				{errors.birthday && (
					<span className={err}>{String(errors.birthday.message)}</span>
				)}
			</div>
			<div>
				<label className={label}>URL de imagen</label>
				<input
					{...register('image_url')}
					placeholder="https://..."
					className={input}
				/>
				{errors.image_url && (
					<span className={err}>{errors.image_url.message}</span>
				)}
			</div>
			<button
				disabled={isSubmitting}
				className="w-full rounded bg-indigo-600 hover:bg-indigo-700 text-white py-2 font-semibold"
			>
				{isSubmitting ? 'Guardando...' : 'Guardar'}
			</button>
		</form>
	);
};
