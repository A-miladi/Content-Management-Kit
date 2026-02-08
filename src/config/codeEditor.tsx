import React from 'react';
import { ComponentConfig } from '@measured/puck';
import { CodeEditor } from '@/components/puck-components';
import { HtmlEditorField } from '@/components/puck-fields';
import { FieldRenderProps, PuckComponentProps } from './types';

/**
 * Code Editor component configuration
 */
export const codeEditorConfig: ComponentConfig<
	PuckComponentProps['CodeEditorBlock']
> = {
	label: 'ویرایشگر کد',
	fields: {
		htmlContent: {
			type: 'custom',
			label: 'کد HTML',
			render: ({ name, value, onChange, field }: FieldRenderProps) => {
				return (
					<HtmlEditorField
						name={name}
						value={value}
						onChange={onChange}
						field={field}
						label="کد نویسی کنید HTML/CSS"
						id={`field-${name}`}
					/>
				);
			},
		},
	},
	defaultProps: {
		htmlContent:
			'<div class="p-4 bg-white rounded-md shadow-md">\n  <h2 class="text-xl font-bold mb-2">عنوان بلوک</h2>\n  <p class="text-gray-700">این یک بلوک قابل ویرایش با کد HTML و Tailwind CSS است.</p>\n</div>',
	},
	render: (props: PuckComponentProps['CodeEditorBlock']) => (
		<CodeEditor {...props} />
	),
};
