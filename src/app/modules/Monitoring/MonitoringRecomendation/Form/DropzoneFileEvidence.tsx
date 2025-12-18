import React from 'react';
import { useDropzone } from 'react-dropzone';

type Props = {
	formValues: any;
	setFieldValue: any;
};

const DropzoneFileEvidence: React.FC<Props> = ({
	formValues,
	setFieldValue,
}) => {
	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		accept: {
			'document/pdf': ['.pdf'],
		},
		onDrop: (acceptedFiles) => {
			setFieldValue('fileEvidences', [
				...formValues.fileEvidences,
				...acceptedFiles,
			]);
		},
	});

	return (
		<div className="w-100 d-block">
			{}
			<div {...getRootProps({ className: 'dropzone bg-white' })}>
				<input {...getInputProps()} />
				{isDragActive ? (
					<p>Drop the files here ...</p>
				) : (
					<p className="text-center">
						<i className="fi fi-ss-cloud-upload fs-6 text-primary d-block" />
						Drag drop some files here, or click to select files
					</p>
				)}
			</div>
		</div>
	);
};

export default DropzoneFileEvidence;
