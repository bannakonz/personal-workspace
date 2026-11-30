import { PortfolioPage } from '@/features/portfolio-page';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('en', 'experience');

export default function Page() {
  return <PortfolioPage locale="en" section="experience" />;
}
