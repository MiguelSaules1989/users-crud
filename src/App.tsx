import UsersPage from './pages/UsersPage';
function App() {
	return (
		<main className="bg-slate-900 min-h-screen p-6  text-amber-500">
			<header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
				<h1 className="text-2xl sm:text-3xl font-bold">Users CRUD</h1>
			</header>
			<UsersPage />
		</main>
	);
}
export default App;
