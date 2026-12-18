import Chapter2 from './Chapter2';

const Chapter5: React.FC<{}> = () => {
	return <Chapter2
		hold
		predisasterText={
			<div>
				You held your assets like a champ and were able to survive this crisis without much issue
			</div>
		}
	/>;
};

export default Chapter5;
