import { PortfolioPage } from '@/features/portfolio-page';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('th', 'experience');

export default function Page() {
  return <PortfolioPage locale="th" section="experience" />;
}
