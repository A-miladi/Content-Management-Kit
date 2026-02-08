import React from 'react';

export interface CodeEditorBlockProps {
	htmlContent: string;
}

export const CodeEditorBlock: React.FC<CodeEditorBlockProps> = ({
	htmlContent,
}) => {
	return (
		<div
			style={{
				position: 'relative',
			}}
			data-component-type="html-editor"
		>
			<div dangerouslySetInnerHTML={{ __html: htmlContent }} />
		</div>
	);
};

export default CodeEditorBlock;
