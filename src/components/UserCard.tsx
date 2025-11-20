30;
import type { User } from '../types/user.interface';
interface UserCardProps {
	user: User;
	onEdit: (user: User) => void;
	onDelete: (id: string) => void;
}
export const UserCard = ({ user, onEdit, onDelete }: UserCardProps) => {
	const initials = `${user.first_name?.[0] ?? ''}${
		user.last_name?.[0] ?? ''
	}`.toUpperCase();
	return (
		<article className="flex flex-col items-center justify-between gap-3 border rounded-lg p-3 bg-white dark:bg-slate-800 min-w-2xs">
			<div className="flex items-center gap-3">
				{user.image_url ? (
					<img
						src={user.image_url}
						alt={user.first_name}
						className="w-12 h-12 rounded-full object-cover"
					/>
				) : (
					<div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
						{initials || 'U'}
					</div>
				)}
				<header>
					<h3 className="font-semibold text-slate-800 dark:text-slate-100">
						{user.first_name} {user.last_name}
					</h3>
					<p className="text-sm text-slate-500">{user.email}</p>
				</header>
			</div>
			<nav className="flex items-center gap-2" aria-label="Acciones de usuario">
				<button
					onClick={() => onEdit(user)}
					className="cursor-pointer px-3 py-1 rounded border text-slate-700 hover:text-slate-700 hover:bg-slate-50 dark:text-slate-100 dark:border-slate-600"
				>
					Editar
				</button>
				<button
					onClick={() => onDelete(user.id)}
					className="cursor-pointer px-3 py-1 rounded bg-red-600 text-white hover:bg-red-500"
				>
					Eliminar
				</button>
			</nav>
		</article>
	);
};
