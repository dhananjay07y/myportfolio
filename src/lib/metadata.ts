import { Metadata } from 'next';

export const siteMetadata: Metadata = {
  title: {
    default: 'Dhananjay Yadav | Java Developer & Full Stack Developer',
    template: '%s | Dhananjay Yadav',
  },
  description:
    'Dhananjay Yadav is a Java Developer and Full Stack Developer from Lucknow, India. He builds web applications with Java, HTML, CSS, JavaScript, Servlet, JSP, and MySQL, with a focus on AI & ML.',
  keywords: [
    'Dhananjay Yadav',
    'Java Developer',
    'Full Stack Developer',
    'AI & ML Enthusiast',
    'Java',
    'Python',
    'C',
    'HTML',
    'CSS',
    'JavaScript',
    'Servlet',
    'JSP',
    'MySQL',
    'Portfolio',
  ],
  authors: [
    {
      name: 'Dhananjay Yadav',
    },
  ],
  creator: 'Dhananjay Yadav',
  metadataBase:
    process.env.NEXT_PUBLIC_SITE_URL && process.env.NEXT_PUBLIC_SITE_URL !== 'https://vercel.app'
      ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
      : undefined, // provide your deployment URL via NEXT_PUBLIC_SITE_URL env var
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Dhananjay Yadav | Java Developer & Full Stack Developer',
    description:
      'Java Developer and Full Stack Developer from Lucknow, India. Building web applications with Java, Servlet, JSP, and MySQL. Exploring AI & ML.',
    url: 'https://vercel.app',
    siteName: 'Dhananjay Yadav Portfolio',
    images: [
      {
        url: '/og-image.png?v=3', // existing file — replace with your own social card
        width: 1200,
        height: 630,
        alt: 'Dhananjay Yadav | Java Developer & Full Stack Developer',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dhananjay Yadav | Java Developer & Full Stack Developer',
    description:
      'Java Developer and Full Stack Developer from Lucknow, India. Building web applications with Java, Servlet, JSP, and MySQL. Exploring AI & ML.',
    images: ['/og-image.png?v=3'],
  },
  robots: {
    index: true,
    follow: true,
  },
};
