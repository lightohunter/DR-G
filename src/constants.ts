export interface Flavor {
  id: string;
  name: string;
  description: string;
  image: string;
  color: string;
  tags: string[];
}

export const FLAVORS: Flavor[] = [
  {
    id: "original",
    name: "Dr Pepper Original",
    description: "The classic blend of 23 flavors that's been a favorite since 1885.",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800",
    color: "#711F25",
    tags: ["Classic", "Bold", "Unique"]
  },
  {
    id: "cherry",
    name: "Dr Pepper Cherry",
    description: "A smooth, delicious cherry twist on the original 23 flavors.",
    image: "https://images.unsplash.com/photo-1551731589-22240531df8c?auto=format&fit=crop&q=80&w=800",
    color: "#9B1B30",
    tags: ["Sweet", "Fruity", "Smooth"]
  },
  {
    id: "cream-soda",
    name: "Dr Pepper & Cream Soda",
    description: "The perfect harmony of Dr Pepper and smooth, rich cream soda.",
    image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&q=80&w=800",
    color: "#D4AF37",
    tags: ["Creamy", "Indulgent", "Velvety"]
  },
  {
    id: "strawberries-cream",
    name: "Dr Pepper Strawberries & Cream",
    description: "A refreshing burst of strawberry flavor with a creamy finish.",
    image: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&q=80&w=800",
    color: "#E0115F",
    tags: ["Limited", "Sweet", "Summer"]
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "How do you like your flavors?",
    options: [
      { text: "Classic & Bold", value: "original" },
      { text: "Sweet & Fruity", value: "cherry" },
      { text: "Creamy & Smooth", value: "cream-soda" },
      { text: "Refreshing & Unique", value: "strawberries-cream" }
    ]
  },
  {
    id: 2,
    question: "What's your ideal afternoon vibe?",
    options: [
      { text: "Productive & Focused", value: "original" },
      { text: "Fun & Social", value: "cherry" },
      { text: "Relaxed & Cozy", value: "cream-soda" },
      { text: "Adventurous & New", value: "strawberries-cream" }
    ]
  },
  {
    id: 3,
    question: "Pick a dessert:",
    options: [
      { text: "Dark Chocolate", value: "original" },
      { text: "Cherry Pie", value: "cherry" },
      { text: "Vanilla Sundae", value: "cream-soda" },
      { text: "Strawberry Shortcake", value: "strawberries-cream" }
    ]
  }
];
