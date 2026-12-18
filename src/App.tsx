import { useState } from 'react';
import NavigationFooter, { GameNavigationFooter } from './components/NavigationFooter';
import TitleScreenContent from './components/TitleScreenContent';
import AudioContextProvider from './contexts/audio';
import GameContextProvider from './contexts/game';
import NotificationContextProvider from './contexts/notifications';

function App() {
	const [titleScreen, setTitleScreen] = useState(true);

	return (
		<AudioContextProvider>
			<NotificationContextProvider>
				<div className='h-screen flex flex-col bg-light text-black'>
					{
						titleScreen ?
							<>
								<main className='flex-1'>
									<TitleScreenContent setTitleScreen={setTitleScreen} />
								</main>
								<NavigationFooter />
							</> :
							<GameContextProvider>
								{/* <main className='flex-1'>
									<GameContent />
								</main> */}
								<GameNavigationFooter setTitleScreen={setTitleScreen} />
							</GameContextProvider>
					}
				</div>
			</NotificationContextProvider>
		</AudioContextProvider>
	)
}

export default App;

// const GameContent: React.FC<{}> = (props) => {
// 	const ctx = useGame();
// 	return (
// 		<></>
// 	);
// };

// const Orchastrator: React.FC<{}> = (props) => {
// 	const [ titleScreen, setTitleScreen ] = useState(false);
// 	return (
// 		<></>
// 	);
// };
