// No Front matter here

import type { ReactNode } from 'react';

type Props = {
  generator: string;
  title?: string;
  children: ReactNode;
};

export default function BaseLayout({ generator, title, children }: Props) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width" />
        <meta name="generator" content={generator} />
        <title>{title}</title>
      </head>
      <body>{children}</body>
    </html>
  );
}
