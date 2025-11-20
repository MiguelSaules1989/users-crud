import { http } from '../lib/http';
import type {
	User,
	UserCreateInput,
	UserUpdateInput,
} from '../types/user.interface';
const PATH = '/users';
export const UsersService = {
	async getAll(): Promise<User[]> {
		const { data } = await http.get<User[]>(PATH);
		return data;
	},
	async create(payload: UserCreateInput): Promise<User> {
		const { data } = await http.post<User>(PATH, payload);
		return data;
	},
	async update(id: string, payload: UserUpdateInput): Promise<User> {
		const { data } = await http.put<User>(`${PATH}/${id}`, payload);
		return data;
	},
	async remove(id: string): Promise<void> {
		await http.delete(`${PATH}/${id}`);
	},
};
