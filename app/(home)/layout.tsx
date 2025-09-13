import type { Metadata } from "next";
import "app/global.css";

export const metadata: Metadata = {
  title: {
    default: "Axon - 专业医疗数据标注平台",
    template: "%s | Axon - 专业医疗数据标注平台"
  },
  description: "革命性的AI驱动医疗数据标注解决方案，为医疗AI模型训练提供精准、高效、安全的数据标注服务。支持医学影像、病历文本、生理信号等多模态医疗数据标注。",
  keywords: [
    "医疗数据标注",
    "AI医疗",
    "医学影像标注",
    "病历数据处理",
    "医疗AI训练",
    "HIPAA合规",
    "医疗数据安全",
    "深度学习",
    "医疗人工智能",
    "数据标注平台"
  ],
  authors: [{ name: "Axon Team" }],
  creator: "Axon",
  publisher: "Axon",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://axon-medical.com'),
  alternates: {
    canonical: '/',
    languages: {
      'zh-CN': '/zh-cn',
      'en-US': '/en-us',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://axon-medical.com',
    title: 'Axon - 专业医疗数据标注平台',
    description: '革命性的AI驱动医疗数据标注解决方案，为医疗AI模型训练提供精准、高效、安全的数据标注服务',
    siteName: 'Axon',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Axon 医疗数据标注平台',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Axon - 专业医疗数据标注平台',
    description: '革命性的AI驱动医疗数据标注解决方案',
    images: ['/og-image.jpg'],
    creator: '@AxonMedical',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#059669" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
