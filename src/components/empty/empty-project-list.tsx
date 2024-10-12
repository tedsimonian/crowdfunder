import Link from "next/link";

import { cn } from "~/lib/utils";
import { categories } from "~/data/categories";
import { getInternalRoute } from "~/lib/routes";

type CategoryCardProps = {
  title: string;
  description: string;
  icon: React.ElementType;
  background: string;
  href: string;
};

const CategoryCard = ({
  title,
  description,
  icon: Icon,
  background,
  href,
}: CategoryCardProps) => {
  return (
    <div className="relative -m-2 flex items-center space-x-4 rounded-xl p-2 hover:bg-gray-50">
      <div
        className={cn(
          background,
          "flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg",
        )}
      >
        <Icon aria-hidden="true" className="h-6 w-6 text-white" />
      </div>
      <div>
        <h3 className="text-sm font-medium text-gray-900">
          <Link href={href} className="focus:outline-none">
            <span aria-hidden="true" className="absolute inset-0" />
            <span>{title}</span>
            <span aria-hidden="true"> &rarr;</span>
          </Link>
        </h3>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>
    </div>
  );
};

const CategoryGrid = () => {
  return (
    <ul
      role="list"
      className={`mt-6 grid grid-cols-1 gap-6 border-b border-t border-gray-200 py-6 sm:grid-cols-2`}
    >
      {categories.map((category, index) => (
        <li key={index} className="flow-root">
          <CategoryCard
            title={category.label}
            description={category.description}
            icon={category.icon}
            background={category.color}
            href={getInternalRoute("category", { slug: category.id })}
          />
        </li>
      ))}
    </ul>
  );
};

const EmptyProjectList = () => {
  return (
    <div>
      <h2 className="text-base font-semibold leading-6 text-gray-900">
        Oops! It looks like there are no projects yet.
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        Try exploring our other categories to find something that interests you.
      </p>
      <CategoryGrid />
    </div>
  );
};

export default EmptyProjectList;
