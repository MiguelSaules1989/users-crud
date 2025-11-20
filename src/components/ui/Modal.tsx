import { useEffect, useRef } from 'react';
export function Modal({
	open,
	title,
	onClose,
	children,
}: {
	open: boolean;
	title?: string;
	onClose: () => void;
	children: React.ReactNode;
}) {
	const overlayRef = useRef<HTMLDivElement>(null);
	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open, onClose]);
	if (!open) return null;
	return (
		<div
			ref={overlayRef}
			onClick={(e) => {
				if (e.target === overlayRef.current) onClose();
			}}
			className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
		>
			<div
				role="dialog"
				aria-modal="true"
				className="w-full max-w-md rounded-lg bg-white dark:bg-slate-900 shadow-lg p-4"
			>
				{title && (
					<h2 className="text-lg font-semibold mb-3 text-slate-800 dark:text-slate-100">
						{title}
					</h2>
				)}
				{children}
			</div>
		</div>
	);
}
