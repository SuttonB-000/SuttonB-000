export type ResourceLink = {
  label: string;
  href: string;
};

export type PageInfo = {
  title: string;
  summary: string;
  resourceLinks?: ResourceLink[];
};

export type WriteupSection = {
  id: string;
  title: string;
  content: import('react').ReactNode;
};
