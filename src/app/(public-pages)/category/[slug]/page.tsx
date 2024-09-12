import { Suspense } from "react";

import HeaderHOC from "~/components/header/header-hoc";
import PageContainer from "~/components/page-container";
import CategoryProjectsList from "~/components/category-projects-list";
import ProjectsSkeleton from "~/components/skeletons/projects-skeleton";

import { type DynamicPageProps } from "~/types";
import { categories } from "~/data/categories";

type CategoryPageProps = DynamicPageProps<{ slug: string }>;

const CategoryPage = ({ params }: CategoryPageProps) => {
  const _category = categories.find((cat) => cat.id === params.slug);
  const headerText = _category
    ? `${_category?.label} Projects`
    : "All Projects";
  const subheadingText =
    _category?.description ??
    "Explore creative projects brought to you by passionate people";

  return (
    <PageContainer>
      <HeaderHOC header={headerText} subheading={subheadingText}>
        <Suspense fallback={<ProjectsSkeleton />}>
          <CategoryProjectsList category={params.slug} />
        </Suspense>
      </HeaderHOC>
    </PageContainer>
  );
};

export default CategoryPage;
