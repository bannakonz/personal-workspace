import { PortfolioPage } from '@/features/portfolio-page';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('en', 'home');

export default function Page() {
  return <PortfolioPage locale="en" section="home" />;
}
