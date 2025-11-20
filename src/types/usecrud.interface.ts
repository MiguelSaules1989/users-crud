export interface CrudOptions<T, C = Partial<T>, U = Partial<T>> {
	fetchAll: () => Promise<T[]>;
	createOne: (payload: C) => Promise<T>;
	updateOne: (id: Id, payload: U) => Promise<T>;
	removeOne: (id: Id) => Promise<void>;
}
type Id = string;
