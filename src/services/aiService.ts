export async function generateContent(prompt: string): Promise<string> {
	await new Promise((resolve) => setTimeout(resolve, 1500));

	return `محتوای تولید شده توسط هوش مصنوعی بر اساس دستورالعمل: "${prompt}"\n\nاین یک پاسخ موقت است. این سرویس را با ادغام API هوش مصنوعی واقعی خود برای تولید محتوای واقعی جایگزین کنید.`;
}

export async function improveContent(
	existingText: string,
	prompt: string
): Promise<string> {
	await new Promise((resolve) => setTimeout(resolve, 1500));

	return `${existingText}\n\n[بهبود یافته بر اساس دستورالعمل: "${prompt}"]`;
}

export default {
	generateContent,
	improveContent,
};
