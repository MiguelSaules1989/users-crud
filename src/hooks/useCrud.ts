import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CrudOptions } from '../types/usecrud.interface';
type Id = string;
export function useCrud<T extends { id: Id }, C = Partial<T>, U = Partial<T>>({
	fetchAll,
	createOne,
	updateOne,
	removeOne,
}: CrudOptions<T, C, U>) {
	const [items, setItems] = useState<T[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const firstLoadAt = useRef<number | null>(null);
	useLayoutEffect(() => {
		if (firstLoadAt.current === null) {
			firstLoadAt.current = performance.now();
		}
	}, []);
	// READ
	const list = useCallback(async () => {
		try {
			setLoading(true);
			setError(null);
			const data = await fetchAll();
			setItems(data);
		} catch (error) {
			setError('No se pudo obtener la información');
			console.error(error);
		} finally {
			setLoading(false);
		}
	}, [fetchAll]);
	// CREATE
	const create = useCallback(
		async (payload: C) => {
			try {
				setLoading(true);
				setError(null);
				const created = await createOne(payload);
				setItems((prev) => [...prev, created]);
				return created;
			} catch (error) {
				setError('Error al crear el elemento');
				console.error(error);
			} finally {
				setLoading(false);
			}
		},
		[createOne],
	);
	// DELETE
	const remove = useCallback(
		async (id: Id) => {
			try {
				setLoading(true);
				setError(null);
				await removeOne(id);
				setItems((prev) => prev.filter((item) => item.id !== id));
			} catch (error) {
				setError('Error al eliminar el elemento');
				console.error(error);
			} finally {
				setLoading(false);
			}
		},
		[removeOne],
	);
	// UPDATE
	const update = useCallback(
		async (id: Id, payload: U) => {
			try {
				setLoading(true);
				setError(null);
				const updated = await updateOne(id, payload);
				setItems((prev) =>
					prev.map((item) => (item.id === id ? updated : item)),
				);
				return updated;
			} catch (error) {
				setError('Error al actualizar el elemento');
				console.error(error);
			} finally {
				setLoading(false);
			}
		},
		[updateOne],
	);
	const count = useMemo(() => items.length, [items]);
	return {
		items,
		count,
		loading,
		error,
		list,
		create,
		remove,
		update,
	} as const;
}
