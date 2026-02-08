'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import usePost from '@/hooks/usePost';
import { useWebInfoStore } from '@/store/useWebInfoStore';
import { MISAN_CMS_TOKEN } from '@/services';
import TextInput from '@/components/ui/TextInput';
import Button from '@/components/ui/Button';
import { useState, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

interface LoginResponse {
	status: number;
	message: string;
	data: {
		token: string;
		website: {
			id: string;
			name: string;
			slogan: string;
			logo: string;
			favIcon: string | null;
			colors: {
				primary: string;
				secondary: string;
				textColor: string;
				backgroundColor: string;
			};
			subdomain: string;
			domain: string | null;
			userId: string;
			templateId: string;
			websiteCategory: string;
			businessCategoryId: string;
			tenantId: string;
			isActive: boolean;
			createdAt: string;
			updatedAt: string;
		};
	};
}

const schema = yup.object().shape({
	userName: yup.string().required('نام کاربری الزامی است'),
	password: yup
		.string()
		.required('رمز عبور الزامی است')
		.min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد'),
});

type LoginFormData = {
	userName: string;
	password: string;
	subdomain?: string;
	domain?: string;
};

export default function AdminLoginPage() {
	const router = useRouter();
	const { setWebInfo } = useWebInfoStore();
	const [showPassword, setShowPassword] = useState(false);
	const [urlInfo, setUrlInfo] = useState<{
		subdomain?: string;
		domain?: string;
	}>({});

	useEffect(() => {
		const currentUrl = window.location.hostname;
		if (currentUrl.includes('misancms.com')) {
			// Extract subdomain from misancms.com
			const subdomain = currentUrl.split('.')[0];
			setUrlInfo({ subdomain });
		} else {
			// Use the full domain
			setUrlInfo({ domain: currentUrl });
		}
	}, []);

	const {
		register,
		handleSubmit,
		formState: { errors, isValid, isDirty },
	} = useForm<LoginFormData>({
		resolver: yupResolver(schema),
		mode: 'onChange',
	});

	const { loading, execute } = usePost<LoginResponse, LoginFormData>(
		'/owner/login',
		{
			onSuccess: (data) => {
				toast.success(data.message);
				localStorage.setItem(MISAN_CMS_TOKEN, data.data.token);
				setWebInfo(data.data.website);
				router.push('/dashboard');
			},
			onError: (error) => {
				toast.error(error);
			},
		}
	);

	const onSubmit = (data: LoginFormData) => {
		execute({
			...data,
			...urlInfo,
		});
	};

	return (
		<div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
			<div className="w-full max-w-md space-y-8">
				<div>
					<h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
						ورود به پنل مدیریت
					</h2>
				</div>
				<form
					className="mt-8 space-y-8 border p-8 rounded-lg shadow-lg"
					onSubmit={handleSubmit(onSubmit)}
				>
					<div className="space-y-4">
						<TextInput
							{...register('userName')}
							label="نام کاربری"
							required
							errorMessage={errors.userName?.message}
							placeholder="نام کاربری خود را وارد کنید"
							className="h-12 text-black text-md border-2 border-gray-300 rounded-md w-full"
						/>
						<TextInput
							{...register('password')}
							label="رمز عبور"
							type={showPassword ? 'text' : 'password'}
							required
							errorMessage={errors.password?.message}
							placeholder="رمز عبور خود را وارد کنید"
							className="h-12 text-black text-md border-2 border-gray-300 rounded-md w-full"
							icon={
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="text-gray-500 hover:text-gray-700"
								>
									{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
								</button>
							}
							iconPosition="left"
						/>
					</div>

					<Button
						type="submit"
						loading={loading}
						color="secondary"
						variant="contained"
						size="lg"
						className="w-full h-12"
						disabled={!isValid || !isDirty}
					>
						ورود
					</Button>
				</form>
			</div>
		</div>
	);
}
