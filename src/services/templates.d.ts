export interface IGetTemplatesResponse {
	data: ITemplates[];
}

export interface ITemplates {
	id?: string;
	name: string;
	title: string;
	thumbnail: string;
	templatePages?: string[];
	websiteCategory: string[];
}

export interface ICloneTemplatePayload {
	websiteId: string;
	templateId: string;
}
