import type { Config } from 'tailwindcss';

export default {
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/components/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/app/**/*.{js,ts,jsx,tsx,mdx}',
		'./src/**/*.{js,ts,jsx,tsx,mdx}',
	],
	theme: {
		extend: {
			animation: {
				beat: 'beat 0.7s infinite ease-in-out',
			},
			keyframes: {
				beat: {
					'0%, 100%': { transform: 'scale(0.8)', opacity: '0' },
					'50%': { transform: 'scale(1)', opacity: '1' },
				},
			},

			colors: {
				primary: {
					950: '#003624',
					900: '#085F43',
					800: '#07744E',
					700: '#019460',
					600: '#00BE77',
					500: '#03DC8E',
					400: '#2EFAB0',
					300: '#72FFCD',
					200: '#B0FFE3',
					100: '#D6FFF0',
					50: '#EEFFF8',
				},
				neutral: {
					950: '#0C0C0C',
					900: '#3D3D3D',
					800: '#454545',
					700: '#4F4F4F',
					600: '#5D5D5D',
					500: '#6D6D6D',
					400: '#888888',
					300: '#B0B0B0',
					200: '#D1D1D1',
					100: '#E7E7E7',
					50: '#F6F6F6',
				},
				state: {
					300: '#1F1F1F',
					200: '#232323',
					100: '#343434',
					50: '#E5E5E5',
				},
			},

			borderWidth: {
				sm: '1.5px',
			},
			fontSize: {
				'2xs': '10px',
				xs: '12px',
				sm: '14px',
				base: '1rem',
				lg: '16px',
				xl: '18px',
				'2xl': '20px',
			},
			spacing: {
				0: '0px',
				1: '4px',
				2: '8px',
				3: '12px',
				4: '16px',
				5: '20px',
				6: '24px',
			},
			borderRadius: {
				none: '0',
				xs: '4px',
				sm: '6px',
				md: '0.375rem',
				lg: '0.5rem',
				full: '9999px',
			},
			boxShadow: {
				sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
				md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
				lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
				custom_shadow: '0px 0px 5px rgba(136, 136, 136, 0.27)',
			},

			fontFamily: {
				sans: ['var(--font-iranSans)'],
				serif: ['var(--font-morabba)'],
			},
		},
	},
} satisfies Config;
