import { PortfolioPage } from '@/features/portfolio-page';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('en', 'skills');

export default function Page() {
  return <PortfolioPage locale="en" section="skills" />;
}
