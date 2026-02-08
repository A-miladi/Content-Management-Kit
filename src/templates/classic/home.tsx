import { colors } from '@/store/settings';
import Banner from './sections/Baner';
import Blog from './sections/blog/Blog';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import MustSeller from './sections/MustSeller';
import Navbar from './sections/Navbar';
import Newest from './sections/Newest';
import OurServices from './sections/OurServices';
import Product from './sections/product';
import Testimonial from './sections/testimonial/Testimonial';
import WhyUs from './sections/WhyUs';

export default function Home() {
	return (
		<main
			style={{ backgroundColor: colors.backgroundColor }}
			className="text-center h-screen gap-6 overflow-y-scroll justify-center flex flex-wrap items-center relative overflow-x-hidden hide-scrollbar"
		>
			<Navbar />
			<Hero />
			<Product />
			<OurServices />
			<MustSeller />
			<Banner />
			<Newest />
			<WhyUs />
			<Testimonial />
			<Blog />
			<Footer />
		</main>
	);
}
