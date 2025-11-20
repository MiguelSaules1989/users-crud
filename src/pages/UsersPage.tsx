import { useDeferredValue, useMemo, useState, useEffect } from 'react';
import { useCrud } from '../hooks/useCrud';
import type {
	User,
	UserCreateInput,
	UserUpdateInput,
} from '../types/user.interface';
import { Modal } from '../components/ui/Modal';
import { UsersService } from '../services/users.service';
import type { UserFormValues } from '../schemas/user.schema';
import { UserForm } from '../components/UserForm';
import { UserCard } from '../components/UserCard';
const UsersPage = () => {
	const {
		items: users,
		loading,
		error,
		count,
		list,
		create,
		update,
		remove,
	} = useCrud<User, UserCreateInput, UserUpdateInput>({
		fetchAll: UsersService.getAll,
		createOne: UsersService.create,
		updateOne: UsersService.update,
		removeOne: UsersService.remove,
	});
	useEffect(() => {
		list();
	}, [list]);
	const [query, setQuery] = useState('');
	const q = useDeferredValue(query);
	const filtered = useMemo(() => {
		if (!users || !Array.isArray(users)) return [];
		const ql = q.toLowerCase();
		return users.filter((u) =>
			`${u.first_name} ${u.last_name} ${u.email}`.toLowerCase().includes(ql),
		);
	}, [q, users]);
	const [open, setOpen] = useState(false);
	const [mode, setMode] = useState<'create' | 'edit'>('create');
	const [editing, setEditing] = useState<User | null>(null);
	const onCreate = () => {
		setMode('create');
		setEditing(null);
		setOpen(true);
	};
	const onEdit = (u: User) => {
		setMode('edit');
		setEditing(u);
		setOpen(true);
	};
	async function handleSubmit(values: UserFormValues) {
		try {
			// backend acepta fecha coercion; mandamos YYYY-MM-DD por claridad
			const birthday =
				values.birthday instanceof Date
					? values.birthday.toISOString().slice(0, 10)
					: String(values.birthday);
			const payload = { ...values, birthday };
			if (mode === 'create') {
				await create(payload);
			} else if (editing) {
				await update(editing.id, payload);
			}
			setOpen(false);
		} catch (error) {
			console.error('Error al guardar usuario:', error);
		}
	}
	async function handleDelete(id: string) {
		if (confirm('¿Eliminar usuario?')) {
			await remove(id);
		}
	}
	return (
		<section className="space-y-4">
			{error && (
				<aside
					className="bg-red-600 text-white px-3 py-2 rounded flex items-center justify-between"
					role="alert"
				>
					<span>{error}</span>
					<button
						onClick={() => window.location.reload()}
						className="ml-2 px-2 py-1 bg-red-700 rounded text-sm hover:bg-red-800"
					>
						Recargar
					</button>
				</aside>
			)}
			<nav className="flex flex-col sm:flex-row gap-3 items-center sm:items-center justify-center">
				<div className="flex flex-col gap-2 w-64">
					<input
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Buscar..."
						className="w-64 border rounded px-3 py-2"
					/>
					<button
						onClick={onCreate}
						className="px-3 py-2 rounded bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
					>
						Crear Nuevo Usuario
					</button>
				</div>
			</nav>
			<h2>Total de usuarios: {count}</h2>
			{loading ? (
				<div className="space-y-2">
					{Array.from({ length: 4 }).map((_, i) => (
						<div
							key={i}
							className="h-16 bg-slate-200 dark:bg-slate-700 animate-pulse rounded"
						/>
					))}
				</div>
			) : (
				<section aria-label="Lista de usuarios">
					<ul className="flex flex-wrap place-content-center gap-3 list-none">
						{filtered.map((u: User) => (
							<li key={u.id}>
								<UserCard user={u} onEdit={onEdit} onDelete={handleDelete} />
							</li>
						))}
					</ul>
				</section>
			)}
			<Modal
				open={open}
				onClose={() => setOpen(false)}
				title={mode === 'create' ? 'Crear usuario' : 'Editar usuario'}
			>
				<UserForm
					onSubmit={handleSubmit}
					defaultValues={mode === 'edit' ? editing ?? undefined : undefined}
				/>
			</Modal>
		</section>
	);
};
export default UsersPage;
