import { Metadata } from 'next';
import ZomatoRefundNotRecievedClient from './ZomatoRefundNotRecievedClient';

const slug = 'send-a-legal-notice/zomato-refund-not-recieved';
const title = 'Legal Notice for Zomato Refund Not Received | Send Notice';
const description = 'Zomato refund not received? Send an advocate-drafted legal notice under the Consumer Protection Act to recover your money with interest.';
const url = `https://www.legalrecovery.in/${slug}`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: 'https://www.legalrecovery.in/legal-notice-to/zomato',
  },
  openGraph: {
    title,
    description,
    url,
    type: 'article',
    images: [
      {
        url: `/images/og/${slug.split('/').pop()}.jpg`,
        width: 1200,
        height: 630,
        alt: 'Legal Notice for Zomato Refund Not Received',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`/images/og/${slug.split('/').pop()}.jpg`],
  },
};

export default function Page() {
  return <ZomatoRefundNotRecievedClient />;
}
