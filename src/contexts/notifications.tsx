import { UserCircle02Icon } from '@sketchicon/hugeicons';
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { SketchIcon } from 'sketchicon';
import { twMerge } from 'tailwind-merge';
import { wait } from '../utils/animation';

export type Notification = {
	title: string,
	message: string,
	duration: number,
	id?: string
}

type NotificationContextInterface = {
	notifications: Notification[],
	show(notification: Notification): string,
	showAll(notification: Notification[], waitForLast: boolean, cancellationToken?: { value: boolean }): Promise<void>,
	dismiss(id: string): void,
	dismissLast(): void,
	dismissAll(): void
}

const NotificationContext = createContext<NotificationContextInterface>(null!);



export function useNotifications() {
	return useContext(NotificationContext);
}

const NotificationContextProvider: React.FC<{ children?: ReactNode }> = ({ children }) => {
	const [notifications, setNotifications] = useState<Notification[]>([]);

	const show = useCallback((notification: Notification) => {
		const id = notification.id ?? `${Math.random()}`;
		setNotifications(notifications => ([...notifications, { ...notification, id }]));
		return id;
	}, []);

	const showAll = useCallback(async (notifications: Notification[], waitForLast: boolean, cancellationToken?: { value: boolean }) => {
		if (notifications.length == 0)
			return;

		for (const notification of notifications) {
			if (cancellationToken?.value)
				break;
			show(notification);
			const isLast = notification == notifications[notifications.length - 1];
			const shouldWait = !isLast || waitForLast;
			if (shouldWait) {
				await wait(notification.duration);
			}
		}
	}, []);

	const dismiss = useCallback((id: string) => {
		setNotifications(notifications => notifications.filter(n => n.id != id));
	}, []);

	const dismissLast = useCallback(() => {
		setNotifications(notifications => notifications.length == 0 ? [] : notifications.slice(0, notifications.length - 1));
	}, []);

	const dismissAll = useCallback(() => {
		setNotifications([]);
	}, []);

	const value: NotificationContextInterface = {
		notifications,
		show,
		showAll,
		dismiss,
		dismissLast,
		dismissAll
	};

	return (
		<NotificationContext.Provider value={value}>
			{children}
			<NotificationDisplayer notifications={notifications} />
		</NotificationContext.Provider>
	)
}

export default NotificationContextProvider;

const NotificationDisplayer: React.FC<{ notifications: Notification[] }> = ({ notifications }) => {
	return (
		<>
			{notifications.map(notification => <Notification key={notification.id} {...notification} />)}
		</>
		// <div className='absolute top-2 left-0 right-0 flex flex-col justify-center items-center gap-2'>
		// 	{notifications.map(notification => <Notification {...notification} />)}
		// </div>
	);
};

const Notification: React.FC<{
	title: string,
	message: string,
	duration: number,
	id?: string
}> = (props) => {
	const [className, setClassName] = useState("");

	// const mobile = useIsMobile();

	const notifications = useNotifications();

	useEffect(() => {
		setTimeout(() => {
			setClassName("top-4 scale-120");
			setTimeout(() => {
				setClassName("-top-32");
				setTimeout(() => {
					if (props.id) {
						notifications.dismiss(props.id);
					}
				}, 500);
			}, props.duration);
		}, 10);
	}, []);

	return (
		<div className={twMerge('absolute -top-32 left-4 right-4 md:left-1/2 md:-translate-x-1/2 scale-50 bg-dark text-light flex items-center gap-2 p-2 py-1 rounded-2xl md:w-fit transition-all duration-500', className)}>
			<SketchIcon
				icon={UserCircle02Icon}
				size={36}
			/>
			<div>
				<div>
					{props.title}
				</div>
				<div className='text-sm -mt-1'>
					{props.message}
				</div>
			</div>
		</div>
	);
};
