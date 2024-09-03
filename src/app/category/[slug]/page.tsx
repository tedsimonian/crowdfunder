import HeaderHOC from "~/components/header-hoc";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "~/components/ui/card";
import ThreeColumns from "~/components/ui/three-columns";

import _categories from "~/data/_categories.json";

const CategoryPage = ({ params }: { params: { slug: string } }) => {
  const _category = _categories.find((cat) => cat.id === params.slug);
  const headerText = _category ? `${_category?.name} Projects` : "All Projects";
  const subheadingText =
    _category?.description ??
    "Explore creative projects brought to you by passionate people";

  return (
    <div className="mb-12">
      <HeaderHOC header={headerText} subheading={subheadingText}>
        <ThreeColumns>
          <SampleCard />
          <SampleCard />
          <SampleCard />
        </ThreeColumns>
      </HeaderHOC>
    </div>
  );
};

const SampleCard = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
      <CardFooter>
        <p>Card Footer</p>
      </CardFooter>
    </Card>
  );
};

export default CategoryPage;
