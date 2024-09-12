import { type DynamicPageProps } from "~/types";

type MyProjectPageProps = DynamicPageProps<{ id: string; slug: string }>;

const MyProjectPage = ({ params }: MyProjectPageProps) => {
  const { id, slug } = params;
  return (
    <div>
      My Project Page {id} {slug}
    </div>
  );
};

export default MyProjectPage;
