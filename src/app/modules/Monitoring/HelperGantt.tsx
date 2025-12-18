import { Gantt } from 'gantt-task-react';
import React, { useState } from 'react';
// import { initTasks } from './HelperForm'
import 'gantt-task-react/dist/index.css';

export const tasks = [
	{
		start: new Date('2022-1-1'),
		end: new Date('2022-1-15'),
		name: 'Loading...',
		id: 'sm',
		// progress: 25,
		type: 'task',
		hideChildren: false,
		styles: { progressColor: '#d22b2b', progressSelectedColor: '#D22B2B' },
	},
];

const HelperGantt = (props: any) => {
	// const [tasks, setTasks] = useState<any>(initTasks())

	const [tasks, setTasks] = useState<any>([
		{
			start: new Date('2022-1-10'),
			end: new Date('2022-1-10'),
			name: 'Azki Media',
			id: 'sm',
			// progress: 25,
			type: 'project',
			project: '',
			hideChildren: false,
			styles: {
				progressColor: '#d22b2b',
				progressSelectedColor: '#D22B2B',
			},
		},
		{
			start: new Date('2022-1-10'),
			end: new Date('2022-1-10'),
			name: 'Sekawan Studio',
			id: 'ss',
			project: 'sm',
			// progress: 25,
			type: 'project',
			hideChildren: false,
		},
		{
			start: new Date('2022-1-7'),
			end: new Date('2022-1-15'),
			name: 'UI/UX',
			id: 'Task 0',
			progress: 100,
			type: 'task',
			project: 'ss',
			hideChildren: false,
			styles: {
				progressColor: '#d22b2b',
				progressSelectedColor: '#D22B2B',
			},
		},
	]);

	const handleExpanderClick = (task: any) => {
		setTasks(tasks.map((t: any) => (t.id === task.id ? task : t)));
	};
	return (
		<div className="card rounded-3 p-0">
			{/* <div className="card-body">
                {props.tasks?.map((item:any) => {
                    console.log(item)
                    return <p>{item.auditorName}</p>
                })}
            </div> */}
			<div className="card-body overflow-auto pe-0">
				<Gantt
					tasks={tasks}
					onExpanderClick={handleExpanderClick}
					barBackgroundColor="#3D93F5"
					listCellWidth={'150px'}
				/>
			</div>
		</div>
	);
};

export default HelperGantt;
