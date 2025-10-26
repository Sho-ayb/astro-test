import type { ReactNode } from 'react';

type Props = {
  highlight?: boolean;
  children: ReactNode;
};

export default function Card({ highlight = false, children }: Props) {
  const classNameOfCard = highlight ? 'card card--highlight' : 'card';
  return <div className={classNameOfCard}>{children}</div>;
}
