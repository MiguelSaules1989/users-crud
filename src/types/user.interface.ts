export interface User {
	id: string;
	email: string;
	password: string;
	first_name: string;
	last_name: string;
	birthday: string;
	image_url: string;
}
export type UserCreateInput = Omit<User, 'id'>;
export type UserUpdateInput = UserCreateInput;
