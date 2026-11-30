import { PortfolioPage } from '@/features/portfolio-page';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('en', 'contact');

export default function Page() {
  return <PortfolioPage locale="en" section="contact" />;
}
