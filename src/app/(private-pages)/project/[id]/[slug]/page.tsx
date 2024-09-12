import PageContainer from "~/components/page-container";

import { type DynamicPageProps } from "~/types";

type MyProjectPageProps = DynamicPageProps<{ id: string; slug: string }>;

const MyProjectPage = ({ params }: MyProjectPageProps) => {
  const { id, slug } = params;
  return (
    <PageContainer>
      My Project Page {id} {slug}
    </PageContainer>
  );
};

export default MyProjectPage;
