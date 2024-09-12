import {
  Palette,
  BookOpen,
  Lightbulb,
  Film,
  UtensilsCrossed,
  Gamepad2,
  Music,
  BookOpenText,
} from "lucide-react";

export type CategoryBase = {
  id: string;
  label: string;
};

export type Category = CategoryBase & {
  enabled: boolean;
  color: string;
  icon: React.ElementType;
  description: string;
  subcategories: Array<Subcategory>;
};

export type Subcategory = CategoryBase & {
  color: string;
  enabled: boolean;
};

export const categories: Category[] = [
  {
    id: "arts",
    enabled: true,
    label: "Arts",
    icon: Palette,
    description:
      "Discover the artists and organizations using Fundmeister to realize ambitious projects in visual art and performance",
    color: "bg-red-700",
    subcategories: [
      {
        id: "ceramics",
        label: "Ceramics",
        color: "bg-red-600",
        enabled: true,
      },
      {
        id: "digital-art",
        label: "Digital Art",
        color: "bg-red-500",
        enabled: true,
      },
      {
        id: "painting",
        label: "Painting",
        color: "bg-red-400",
        enabled: true,
      },
    ],
  },
  {
    id: "comics-illustration",
    enabled: true,
    label: "Comics & Illustration",
    icon: BookOpen,
    color: "bg-orange-700",
    description:
      "Explore fantastical worlds and original characters from Fundmeister's community of comics creators and illustrators",
    subcategories: [
      {
        id: "comic-books",
        label: "Comic Books",
        color: "bg-orange-600",
        enabled: true,
      },
      {
        id: "anthologies",
        label: "Anthologies",
        color: "bg-orange-500",
        enabled: true,
      },
      {
        id: "webtoons",
        label: "Webtoons",
        color: "bg-orange-400",
        enabled: true,
      },
    ],
  },
  {
    id: "design-tech",
    enabled: true,
    label: "Design & Tech",
    icon: Lightbulb,
    color: "bg-blue-700",
    description:
      "From fine design to innovative tech, discover projects from creators working to build a more beautiful future",
    subcategories: [
      {
        id: "apps",
        label: "Apps",
        color: "bg-blue-600",
        enabled: true,
      },
      {
        id: "hardware",
        label: "Hardware",
        color: "bg-blue-500",
        enabled: true,
      },
      {
        id: "graphic-design",
        label: "Graphic Design",
        color: "bg-blue-400",
        enabled: true,
      },
    ],
  },
  {
    id: "film",
    enabled: true,
    label: "Film",
    icon: Film,
    color: "bg-purple-700",
    description:
      "Join forces with the intrepid filmmakers and festival creators changing the way stories get told on screen",
    subcategories: [
      {
        id: "animation",
        label: "Animation",
        color: "bg-purple-600",
        enabled: true,
      },
      {
        id: "comedy",
        label: "Comedy",
        color: "bg-purple-500",
        enabled: true,
      },
      {
        id: "fantasy",
        label: "Fantasy",
        color: "bg-purple-400",
        enabled: true,
      },
    ],
  },
  {
    id: "food-craft",
    enabled: true,
    label: "Food & Craft",
    icon: UtensilsCrossed,
    color: "bg-yellow-700",
    description:
      "See how artisans and entrepreneurs are using Fundmeister to break new ground in food, fashion, and crafts",
    subcategories: [
      {
        id: "cookbooks",
        label: "Cookbooks",
        color: "bg-yellow-600",
        enabled: true,
      },
      {
        id: "drinks",
        label: "Drinks",
        color: "bg-yellow-500",
        enabled: true,
      },
      {
        id: "food-trucks",
        label: "Food Trucks",
        color: "bg-yellow-400",
        enabled: true,
      },
    ],
  },
  {
    id: "games",
    enabled: true,
    label: "Games",
    icon: Gamepad2,
    color: "bg-green-700",
    description:
      "From tabletop adventures to beloved revivals, discover the projects forging the future of gameplay",
    subcategories: [
      {
        id: "gaming-hardware",
        label: "Gaming Hardware",
        color: "bg-green-600",
        enabled: true,
      },
      {
        id: "mobile-games",
        label: "Mobile Games",
        color: "bg-green-500",
        enabled: true,
      },
      {
        id: "puzzles",
        label: "Puzzles",
        color: "bg-green-400",
        enabled: true,
      },
    ],
  },
  {
    id: "music",
    enabled: true,
    label: "Music",
    icon: Music,
    color: "bg-indigo-700",
    description:
      "Discover new albums, performances, and independent venues from creators using Fundmeister to shape the future of sound",
    subcategories: [
      {
        id: "classical",
        label: "Classical",
        color: "bg-indigo-600",
        enabled: true,
      },
      {
        id: "hip-hop",
        label: "Hip-Hop",
        color: "bg-indigo-500",
        enabled: true,
      },
      {
        id: "pop",
        label: "Pop",
        color: "bg-indigo-400",
        enabled: true,
      },
    ],
  },
  {
    id: "publishing",
    enabled: true,
    label: "Publishing",
    icon: BookOpenText,
    color: "bg-amber-700",
    description:
      "Explore how writers and publishers are using Fundmeister to bring new literature, periodicals, podcasts, and more to life",
    subcategories: [
      {
        id: "fiction",
        label: "Fiction",
        color: "bg-amber-600",
        enabled: true,
      },
      {
        id: "poetry",
        label: "Poetry",
        color: "bg-amber-500",
        enabled: true,
      },
      {
        id: "translations",
        label: "Translations",
        color: "bg-amber-400",
        enabled: true,
      },
    ],
  },
];
