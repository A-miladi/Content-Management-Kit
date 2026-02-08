'use client';

import type { Data } from '@measured/puck';
import { Render } from '@measured/puck';
import config from '@/config/puck.config';

export function ClientRender({ data }: { data: Data }) {
	return <Render config={config} data={data} />;
}
