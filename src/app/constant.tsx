import persianHeritage from "../../public/persianHeritage.png";
import abstractImage from "../../public/abstractImage.png";
import persianImage from "../../public/persianImage.png";
import scandinavianImage from "../../public/scandinavianImage.png";
import emeraldImage from "../../public/emeraldImage.png";
import runnerImage from "../../public/runnerImage.png";
import burgundyPrayer from "../../public/burgundyPrayer.png";
import emeraldPrayer from "../../public/emeraldPrayer.png";
import creamPrayer from "../../public/creamPrayer.png";
import pm4 from "../../public/pm4.png";

import { Award, Gem, Headphones, LayoutDashboard, RotateCcw, Shield, Truck, PackageCheck, BadgeCheck, ShieldCheck } from "lucide-react";
import { Settings } from "lucide-react";
import { Boxes } from "lucide-react";
import { Mail } from "lucide-react";
import { ChartColumnDecreasing } from "lucide-react";
// import {  } from "./admin/AdminType";
import { Column } from "./admin/AdminUi/ProductTable/ProductTable";
import { ProductFormValues } from "./admin/AdminType";
import OptimizedImage from "./(public)/components/OptimizedImage/OptimizedImage";
import {
  
  FileText,
  Tag,

  type LucideIcon,
} from "lucide-react";

import {
   ShoppingCart, Package, Users, BarChart3,
  
} from "lucide-react";
import AdminBadge from "./admin/AdminUi/AdminBadge/AdminBadge";

export const qualityFeatures = [
  {
    icon: Gem,
    label: "Premium Materials",
    description:
      "Only the finest wool, silk, and natural fibers sourced from trusted suppliers worldwide.",
  },
  {
    icon: Award,
    label: "Master Craftsmanship",
    description:
      "Every knot tied by artisans with 20+ years of experience in traditional weaving techniques.",
  },
  {
    icon: Shield,
    label: "Quality Guaranteed",
    description:
      "Rigorous 27-point inspection ensures every rug meets our exacting standards before shipping.",
  },
];

 export const trustItems = [
  {
    icon: Truck,
    title: "Free Worldwide Shipping",
    description: "On orders over QAR 500",
    accent: "from-amber-500 to-amber-600",
    href: "/shipping",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description: "Contact us if your item arrives damaged or incorrect.",
    accent: "from-emerald-500 to-emerald-600",
    href: "/quality-assurance",
  },
  {
    icon: BadgeCheck,
    title: "Returns & Exchanges",
    description: "See our eligibility requirements and return conditions.",
    accent: "from-blue-500 to-blue-600",
    href: "/returns-exchanges",
  },
  {
    icon: PackageCheck,
    title: "Secure Delivery",
    description: "Carefully packaged and delivered to your door.",
    accent: "from-amber-500 to-amber-600",
    href: "/secure-delivery",
  },
  {
    icon: Gem,
    title: "Authenticity Certified",
    description: "Every piece verified authentic",
    accent: "from-amber-500 to-amber-600",
    href: "/authenticity",
  },
];

export const navItems = [
  { label: "Shop", href: "/shop" },
  { label: "Prayer Mats", href: "/prayerMats" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const products = [
  {
    id: "1",
    name: "Persian Heritage Collection",
    price: 2850,
    rating: 4.8,
    reviews: 24,
    image: persianHeritage,
    category: "Oriental",
    description:
      "An exquisite hand-knotted Persian rug featuring traditional medallion design with rich navy blues and gold accents.",
    specs: {
      size: "8' x 10'",
      material: "100% Wool",
      knots: "Hand-knotted, 120 knots per square inch",
      origin: "Iran",
      weight: "45 lbs",
    },
    inStock: true,
  },
  {
    id: "2",
    name: "Abstract Dream",
    category: "Contemporary",
    price: 1950,
    image: abstractImage,
    description:
      "Modern abstract design with bold shapes and layered textures for statement interiors.",
    specs: {
      size: "8' x 10'",
      material: "100% Wool",
      knots: "Hand-knotted, 120 knots per square inch",
      origin: "Iran",
      weight: "45 lbs",
    },
  },
  {
    id: "3",
    name: "Royal Medallion",
    category: "Traditional",
    price: 3200,
    image: persianImage,
    isNew: true,
    description:
      "Classic central medallion rug with detailed borders and a luxurious, timeless feel.",
    specs: {
      size: "8' x 10'",
      material: "100% Wool",
      knots: "Hand-knotted, 120 knots per square inch",
      origin: "Iran",
      weight: "45 lbs",
    },
  },
  {
    id: "4",
    name: "Nordic Minimal",
    category: "Modern",
    price: 1450,
    image: scandinavianImage,
    description:
      "Scandinavian-inspired minimal rug with clean lines and a soft neutral palette.",
    specs: {
      size: "8' x 10'",
      material: "100% Wool",
      knots: "Hand-knotted, 120 knots per square inch",
      origin: "Iran",
      weight: "45 lbs",
    },
  },
  {
    id: "5",
    name: "Emerald Luxury",
    category: "Contemporary",
    price: 2100,
    image: emeraldImage,
    description:
      "Deep emerald tones with subtle sheen, perfect for adding a touch of luxury.",
    specs: {
      size: "8' x 10'",
      material: "100% Wool",
      knots: "Hand-knotted, 120 knots per square inch",
      origin: "Iran",
      weight: "45 lbs",
    },
  },
  {
    id: "6",
    name: "Tribal Runner",
    category: "Vintage",
    price: 1650,
    image: runnerImage,
    description:
      "Narrow tribal runner with geometric patterns, ideal for hallways and entryways.",
    specs: {
      size: "8' x 10'",
      material: "100% Wool",
      knots: "Hand-knotted, 120 knots per square inch",
      origin: "Iran",
      weight: "45 lbs",
    },
  },
];

export const prayerMats = [
  {
    id: "pm-1",
    name: "Emerald Blessings",
    price: 180,
    image: emeraldPrayer,
    isNew: true,
    description:
      "Luxurious emerald-toned prayer mat with detailed border motifs for a refined, spiritual ambiance.",
  },
  {
    id: "pm-2",
    name: "Burgundy Heritage",
    price: 165,
    image: burgundyPrayer,
    description:
      "Rich burgundy mat inspired by traditional patterns, offering comfort and timeless elegance.",
  },
  {
    id: "pm-3",
    name: "Cream Serenity",
    price: 175,
    image: creamPrayer,
    isNew: true,
    description:
      "Soft cream-colored mat with subtle detailing, designed to create a calm and peaceful space.",
  },
  {
    id: "pm-4",
    name: "Serenity",
    price: 175,
    image: pm4,
    isNew: true,
    description:
      "Classic prayer mat with gentle tones and a soothing design, ideal for daily use.",
  },
];

export const shopFooter = [
  {
    name: "All Rugs",
    id: 1,
    link: "/products",
  },
  { name: " New Arrivals", id: 2, link: "/products" },
  { name: "sale", id: 3, link: "/products" },
];

export const aboutFooter = [
  { name: " Our Story", id: 1, link: "/about" },
  { name: "craftmanship", id: 2, link: "/about" },
  { name: "Contact", id: 3, link: "/contact" },
];

export const carpetSize = ["80 * 120",];

export const SpecificationHeader = [
  { value: "specs", label: "specification" },
  { value: "care guide", label: "care guide" },
  { value: "shipping info", label: "shipping info" },
];

export const inspirationPosts = [
  {
    id: 1,
    title: "Layering Rugs: The Art of Contemporary Design",
    excerpt:
      "Discover how to layer multiple rugs to create depth and visual interest in modern interiors.",
    content: `Layering rugs has become one of the most innovative techniques in contemporary interior design. By combining different textures, patterns, and colors, you can create a visually dynamic space that tells a story of your personal style.
  
  The Art of Balance
  When layering rugs, it's essential to maintain visual balance. Start with a larger, neutral base rug that anchors the room. This foundational piece should complement your existing decor without overwhelming the space. Consider colors that are present in your furniture or wall art to create a cohesive look.
  
  Playing with Patterns and Textures
  The beauty of layering lies in mixing different patterns and textures. Pair a solid neutral base with a patterned accent rug on top. The key is ensuring the colors complement each other while maintaining visual interest. A traditional Persian rug layered with a modern geometric piece creates an intriguing contrast that modern design enthusiasts love.
  
  Size Matters
  The size of your layered rugs significantly impacts the overall effect. Generally, your base rug should be large enough to anchor furniture on at least three sides. The accent rug placed on top should be smaller, typically around 25-30% of the base rug's size.
  
  Creating Focal Points
  Layering rugs naturally creates focal points in your room. Position your accent rug in areas that draw attention—under a coffee table, beneath a seating arrangement, or to define a specific zone in an open floor plan. This technique not only adds visual interest but also helps organize space functionally.
  
  Practical Considerations
  Ensure that layered rugs are secured properly. Use a rug pad under each layer to prevent shifting and protect your flooring. This maintains both safety and the aesthetic appeal of your design.`,
    category: "Design Tips",
    date: "Dec 15, 2024",
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    author: "Sarah Mitchell",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Boho Elegance: Creating a Moroccan-Inspired Home",
    excerpt:
      "Explore traditional patterns and warm tones that bring global elegance to your space.",
    content: `Moroccan design has captured the hearts of interior enthusiasts worldwide with its rich colors, intricate patterns, and warm, inviting aesthetic. Creating a Moroccan-inspired home is about more than just choosing the right rug—it's about embracing a lifestyle of comfort and global appreciation.
  
  The Foundation: Colors and Warmth
  Moroccan design is characterized by warm, earthy tones mixed with jewel-toned accents. Think burnt orange, deep reds, warm terracotta, and rich blues. These colors work together to create a space that feels both luxurious and comfortable. Start by selecting a quality Moroccan rug as your color anchor, then build your room around these tones.
  
  Textiles and Layering
  Beyond rugs, Moroccan style celebrates layered textiles. Pair your rug with patterned cushions, intricate tapestries, and woven throws. These elements add depth and texture, creating a space that invites touch and comfort. The goal is to create layers of visual interest that draw the eye and create a sense of abundance.
  
  Geometric Patterns and Symbolism
  Moroccan patterns are more than decorative—they carry cultural significance. Diamond patterns symbolize protection, while chevron patterns represent strength. By incorporating these traditional patterns through your rug choice, you're bringing meaningful design elements into your space.
  
  Furniture and Accessories
  Low-profile furniture, ornate brass accents, and carved wooden pieces complement Moroccan rugs beautifully. Lanterns, poufs, and carved screens add authenticity and complete the aesthetic. The arrangement should feel relaxed and inviting, not formal or rigid.
  
  Lighting
  Moroccan design emphasizes warm, diffused lighting. Lanterns and pendant lights with intricate metalwork create beautiful shadows that enhance the richness of your rug patterns. This lighting approach adds drama and warmth to the space.
  
  Creating Your Own Moroccan Sanctuary
  The key to authentic Moroccan design is creating a space that feels welcoming and lived-in. Your Moroccan rug should serve as the centerpiece that ties all these elements together, creating a cohesive, inviting atmosphere.`,
    category: "Style Guide",
    date: "Dec 8, 2024",
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    author: "Elena Rodriguez",
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "The Psychology of Color in Home Design",
    excerpt:
      "Learn how different rug colors influence mood and perception in interior spaces.",
    content: `Color psychology is a powerful tool in interior design. The colors you choose for your rugs and home directly influence your mood, energy levels, and overall well-being. Understanding the psychological effects of different colors can help you create the perfect ambiance for your space.
  
  Warm Colors: Energy and Comfort Warm colors like red, orange, and yellow evoke feelings of warmth, energy, and comfort. A rug in warm tones creates an inviting, energetic space—perfect for living rooms and dining areas where family gathers. These colors are known to stimulate appetite and conversation, making them ideal for social spaces.
  
  Cool Colors: Calm and Serenity Blues, greens, and purples have a calming effect on the mind. These colors lower blood pressure and heart rate, creating a peaceful atmosphere. Cool-toned rugs work wonderfully in bedrooms, bathrooms, and meditation spaces where relaxation is the goal.
  
  Neutral Palettes: Balance and Flexibility
  Neutrals like beige, gray, and cream provide balance and flexibility. They serve as excellent foundations that allow other design elements to shine. A neutral rug creates a versatile backdrop that adapts to changing seasons and decor styles.
  
  The Impact of Saturation
  The saturation level of a color affects its psychological impact. Saturated, bold colors create more dramatic effects, while muted, desaturated colors provide subtlety and sophistication. Consider your room's purpose when choosing the saturation level of your rug.
  
  Cultural Color Associations
  Different cultures associate different meanings with colors. In Western design, white represents purity and simplicity, while in Eastern cultures, white can symbolize mourning. Understanding these associations helps you make intentional color choices.
  
  Personal Preferences Matter
  While color psychology provides guidelines, your personal preference and emotional response to colors matter most. Choose a rug color that makes you feel good when you walk into the room. After all, your home should reflect your personality and bring you joy.`,
    category: "Design Tips",
    date: "Dec 1, 2024",
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    author: "Dr. James Patterson",
    readTime: "7 min read",
  },
  {
    id: 4,
    title: "Sustainability in Luxury: Ethical Rug Sourcing",
    excerpt:
      "Understanding our commitment to fair trade and eco-friendly rug production methods.",
    content: `In today's world, luxury is no longer just about aesthetics—it's about responsibility. Sustainable and ethical rug sourcing is not a trend; it's a commitment to creating beautiful products while respecting people and the planet.
  
  Our Ethical Commitment
  At Luxury Carpets & Rugs, we believe that true luxury comes from knowing your purchase makes a positive impact. We work directly with artisan communities, ensuring fair wages, safe working conditions, and respect for traditional craftsmanship.
  
  Traditional Handcraftsmanship
  Many of our rugs are hand-knotted by master artisans who have inherited their skills through generations. By supporting these artisans, we help preserve cultural heritage while creating employment opportunities in developing communities. Each rug tells a story of human skill and dedication.
  
  Sustainable Materials
  We source natural, renewable materials whenever possible. Wool from sustainably managed herds, plant-based dyes, and eco-friendly production processes reduce our environmental footprint. These materials are not only better for the planet—they create superior, longer-lasting rugs.
  
  Fair Trade Practices
  Fair trade ensures that artisans receive fair compensation for their work and operate in safe, respectful conditions. We maintain transparent relationships with our producers and conduct regular audits to ensure standards are met.
  
  Environmental Impact
  The rug industry has historically been resource-intensive. We've implemented water conservation techniques, natural dye practices, and waste reduction programs. Our goal is to create luxury products that don't compromise environmental integrity.
  
  Your Role in Sustainability
  When you choose a Luxury Carpets & Rugs product, you're making a statement about the kind of world you want to live in. You're supporting artisans, preserving traditions, and protecting the environment. That's the true meaning of sustainable luxury.`,
    category: "About Us",
    date: "Nov 24, 2024",
    image: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    author: "Michael Chen",
    readTime: "6 min read",
  },
  {
    id: 5,
    title: "Timeless Classics: Investing in Heirloom Rugs",
    excerpt:
      "Why traditional hand-knotted rugs are investments that appreciate over time.",
    content: `Unlike most home furnishings that depreciate over time, high-quality hand-knotted rugs appreciate in value. A well-maintained rug can become an heirloom piece passed down through generations, increasing in worth and sentimental value.
  
  Understanding Rug Investment Value
  The value of a rug is determined by several factors: age, material quality, dye authenticity, knot density, and condition. Antique rugs in excellent condition often sell for significantly more than their original purchase price. This makes them one of the few home items that function as both beautiful decor and financial investment.
  
  Craftsmanship and Materials
  Hand-knotted rugs made from pure wool and natural dyes hold their value better than machine-made alternatives. Each knot is tied by hand, creating a durable product that withstands decades of use. The time investment in creating these pieces is reflected in their longevity and value.
  
  Authenticity Matters
  Rugs made by known artisans or from specific regions (Persian, Turkish, Afghan) often have documented provenance that increases their value. The story behind your rug—where it was made, who created it, what traditions it represents—adds to its investment appeal.
  
  Proper Care Increases Value
  Maintaining your rug properly is essential for preserving its value. Regular gentle cleaning, proper storage, and professional restoration when needed can keep your rug looking beautiful for decades. A well-maintained rug retains its colors and structural integrity, directly impacting its resale value.
  
  Passing Down Traditions
  Many families treasure rugs that have been in their homes for generations. These pieces become tied to family memories and history, taking on intangible value that money can't measure. An investment rug becomes a legacy piece that tells your family's story.
  
  Making Your Investment Choice
  When considering a rug as an investment, choose pieces from reputable sources with documented authenticity. Focus on quality materials, excellent craftsmanship, and timeless designs that won't feel dated. Your investment today becomes tomorrow's family heirloom.`,
    category: "Style Guide",
    date: "Nov 17, 2024",
    image: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    author: "Victoria Stone",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "Minimalist Interiors: Less is More",
    excerpt:
      "How to choose the perfect rug for a minimalist aesthetic without compromising elegance.",
    content: `Minimalism is not about having an empty space—it's about intentionality. Every piece should serve a purpose and contribute to the overall harmony of your room. When it comes to rugs, minimalist design focuses on simplicity, quality, and functional beauty.

  The Minimalist Rug Philosophy
  In minimalist design, a rug is more than decoration—it's a functional piece that defines space and adds warmth. Choose a single, high-quality rug rather than multiple pieces. A minimalist rug should have clean lines, a limited color palette, and exceptional craftsmanship.

  Color Palettes for Minimalism
  Neutral colors dominate minimalist interiors. Think whites, grays, soft beiges, and muted taupes. These colors create a calm, cohesive backdrop that allows other quality pieces in your room to stand out. A neutral rug serves as the foundation upon which your minimalist design is built.

  Pattern Considerations
  While minimalism often emphasizes solidity, subtle patterns can add interest without clutter. Geometric designs with limited color variations, natural textures, or tone-on-tone patterns work beautifully in minimalist spaces. The key is restraint—let the quality of materials and craftsmanship speak for itself.

  Quality Over Quantity
  Invest in one exceptional rug rather than multiple mediocre pieces. Choose pure materials—wool, silk, or natural fibers—that age beautifully and improve with time. A quality minimalist rug becomes an anchor piece that elevates your entire interior.

  Functional Space Definition
  In minimalist design, rugs serve the practical purpose of defining spaces and adding acoustic warmth. In an open floor plan, a well-chosen rug creates distinct zones without visual clutter. It grounds furniture arrangements and ties your room together.

  The Beauty of Simplicity
  Minimalist design celebrates the beauty found in simplicity. Your rug doesn't need bold patterns or vibrant colors to be stunning. The right minimalist rug—with perfect proportions, quality materials, and subtle elegance—becomes a focal point through sheer refinement.`,
    category: "Design Tips",
    date: "Nov 10, 2024",
    image: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
    author: "David Minimalist",
    readTime: "5 min read",
  },
  {
    id: 7,
    title: "The Art of Rug Layering: Master the Mix",
    excerpt:
      "Advanced techniques for combining multiple rugs to create depth, texture, and visual intrigue in any space.",
    content: `Layering rugs is an art form that transforms ordinary spaces into extraordinary ones. When done thoughtfully, multiple rugs create a curated, lived-in look that adds personality and depth to your home. Here's how to master this sophisticated technique.

  Foundation First
  Start with a large, neutral base rug that anchors your space. This foundational piece should be substantial enough to ground your furniture—ideally extending beyond the front legs of sofas and chairs. Natural fibers like jute, sisal, or a flat-weave wool in a muted tone work beautifully as base layers.

  The Accent Layer
  Your top rug is where personality shines. Choose a smaller rug with pattern, color, or texture that contrasts with your base. A vintage Persian on natural jute, a geometric wool on flat-weave, or a sheepskin on Persian creates dynamic visual interest.

  Scale and Proportion
  The accent rug should be roughly 2/3 the size of your base rug or smaller. Too large and it loses the layered effect; too small and it looks like a bath mat. Position it slightly off-center for an organic, collected feel.

  Texture Play
  Mix high-pile with low-pile, smooth with nubby, flat-weave with plush. This tactile contrast invites touch and adds dimensionality that single rugs can't achieve. A shaggy Moroccan on smooth jute creates irresistible textural intrigue.

  Color Coordination
  Pull a color from your accent rug and repeat it in your space—throw pillows, artwork, or a vase. This creates cohesion while letting the layered rugs remain the star. The base rug stays neutral; the accent rug provides the palette.

  Room-by-Room Guide
  Living room: Large natural fiber base + Persian accent under coffee table. Bedroom: Neutral flat-weave under bed + sheepskin or small pattern rug bedside. Dining: Large jute + vintage runner centered on table.

  Common Mistakes to Avoid
  Don't layer more than two rugs (it looks cluttered). Avoid matching patterns that compete. Don't forget rug pads between layers for stability. Ensure doors can still open over layered height.

  The Confidence to Mix
  Layering rugs takes confidence, but the results are worth it. Start small—a sheepskin on your favorite chair, a runner layered in your entryway. Build confidence, then scale up. Your space will thank you for the depth and warmth.`,
    category: "Design Tips",
    date: "Jan 15, 2025",
    image: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 99%, #fad0c4 100%)",
    author: "Sophia Alvarez",
    readTime: "8 min read",
  },
  {
    id: 8,
    title: "Persian vs. Turkish vs. Moroccan: Know Your Origins",
    excerpt:
      "A deep dive into the distinct characteristics, patterns, and cultural heritage of three iconic rug-making traditions.",
    content: `Not all hand-knotted rugs are created equal. Understanding the unique characteristics of Persian, Turkish, and Moroccan rug traditions helps you choose pieces that resonate with your aesthetic and values. Each tradition carries centuries of cultural wisdom.

  Persian Rugs: The Poetry of Knots
  Persian rugs (from Iran) are renowned for their asymmetrical (Senneh) knot, allowing incredibly fine detail. They feature curvilinear designs—medallions, floral motifs, garden scenes—with remarkable precision. High knot counts (200-800+ KPSI) enable photorealistic patterns.

  Color Palette: Rich reds, deep blues, ivory, sage green, gold. Natural dyes from madder, indigo, pomegranate, and walnut husks create colors that age beautifully.

  Regional Styles: Tabriz (fine, pictorial), Isfahan (silk, intricate), Kashan (central medallion), Heriz (geometric, durable), Qashqai (tribal, nomadic).

  Turkish Rugs: Geometry as Art
  Turkish (Anatolian) rugs use the symmetrical (Ghiordes) knot, creating bold, geometric patterns. Double-knotted for exceptional durability. Designs feature octagons, diamonds, stars, and stylized florals with mathematical precision.

  Color Palette: Warm reds, burnt orange, deep blues, cream, black. Natural dyes yield colors that deepen rather than fade.

  Regional Styles: Hereke (silk, palace quality), Oushak (large-scale floral, soft palette), Kilim (flat-weave, tribal), Bergama (bold geometry, tribal).

  Moroccan Rugs: Soul in Every Knot
  Moroccan (Berber) rugs prioritize expression over perfection. Beni Ourain (High Atlas) feature ivory fields with black/brown diamond lattices. Azilal rugs burst with color and abstract symbolism. Boucherouite (rag rugs) transform textile scraps into vibrant tapestries.

  Color Palette: Cream/ivory bases (Beni Ourain), explosive multicolor (Azilal), rainbow scraps (Boucherouite). Natural and recycled dyes.

  Cultural Philosophy: Each pattern tells a story—protection from evil eye, fertility symbols, marriage wishes, tribal identity. Imperfections are intentional, representing human touch.

  Choosing Your Tradition
  Persian for formal elegance, intricate detail, investment value. Turkish for geometric boldness, durability, architectural harmony. Moroccan for texture, warmth, bohemian soul, modern versatility.

  Authenticity Markers
  Look for: Hand-knotted construction (check back for knot visibility), natural dyes (color variation, no bleeding), regional design authenticity, artisan signatures or workshop marks, certificate of origin.`,
    category: "Cultural Heritage",
    date: "Jan 8, 2025",
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    author: "Dr. Amira Hassan",
    readTime: "10 min read",
  },
  {
    id: 9,
    title: "Rug Care 101: Extend the Life of Your Investment",
    excerpt:
      "Essential maintenance practices that keep your handcrafted rugs beautiful for generations.",
    content: `A quality handcrafted rug is an investment that, with proper care, lasts for generations. These maintenance practices protect your investment and preserve the beauty of your rug for decades.

  Daily Habits
  Rotate your rug 180 degrees every 6 months for even wear and sun exposure. Vacuum gently with suction only (no beater bar) weekly for high-traffic areas, monthly for low-traffic. Spot-clean spills immediately—blot, don't rub.

  Deep Cleaning Schedule
  Professional cleaning every 2-3 years for wool, annually for silk. Choose cleaners experienced with hand-knotted rugs and natural dyes. Avoid steam cleaning, harsh chemicals, or machines that can damage fibers and dyes.

  Stain Management
  Water-based spills: Blot with clean white cloth, dilute with cold water, blot dry. Oil-based: Apply cornstarch/baking soda, let absorb, vacuum, then spot-clean with mild wool-safe detergent. Never use bleach, ammonia, or oxygen cleaners.

  Storage Wisdom
  Roll (never fold) with pile facing inward. Wrap in breathable cotton/muslin—never plastic. Store elevated, in climate-controlled space away from moisture and pests. Add cedar blocks for natural moth protection.

  Damage Prevention
  Use quality rug pads—prevents slipping, adds cushion, protects floor and rug backing. Avoid direct sunlight (UV degrades dyes and fibers). Keep away from heating vents and damp areas. Use furniture coasters under heavy pieces.

  Professional Restoration
  Fringe repair, edge binding, hole reweaving, color restoration—these specialized skills extend rug life. Address small issues before they become major problems. Find restorers who specialize in your rug's tradition.

  Moth Prevention
  Wool attracts moths. Regular vacuuming disrupts eggs. Cedar, lavender, or commercial deterrents help. Annual professional cleaning removes larvae. If you see webbing or bare spots, act immediately—moths spread fast.

  The Payoff
  Consistent care transforms your rug from a purchase into an heirloom. Well-maintained rugs appreciate in value, develop beautiful patina, and carry family memories across generations. The effort is small; the legacy is lasting.`,
    category: "Care & Maintenance",
    date: "Jan 1, 2025",
    image: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    author: "Roberto Martinez",
    readTime: "7 min read",
  },
  {
    id: 10,
    title: "Color Trends 2025: What Designers Are Choosing",
    excerpt:
      "Forecasting the rug colors that will define interiors this year—from earthy warmth to bold statements.",
    content: `Color trends reflect our collective mood. After years of cool grays and stark whites, 2025 embraces warmth, connection, and nature-inspired palettes. Here's what leading designers are specifying.

  Terracotta Renaissance
  Burnt clay, adobe, sun-baked earth—terracotta in all its variations is the color of the year. It grounds spaces with warmth, pairs beautifully with neutrals and greens, and works across styles from modern to traditional. A terracotta rug instantly ages a space with soul.

  Sage & Moss Greens
  Deepening the botanical trend, 2025's greens are complex—moss, sage, eucalyptus, olive. These sophisticated neutrals bring nature indoors, calm the nervous system, and complement wood tones beautifully. Green rugs are the new neutral.

  Warm Neutrals: Beyond Greige
  Creamy off-whites, mushroom, warm stone, sand, latte. These aren't flat beiges—they have undertones that shift with light. They create serene backdrops that let texture and form take center stage. The ultimate chameleon rugs.

  Jewel Tone Accents
  Sapphire, ruby, emerald, amethyst—but used strategically as accents, not full-room commitments. A sapphire medallion in a neutral Persian, ruby highlights in a Turkish kilim. Jewel tones add drama without overwhelming.

  Monochromatic Depth
  Tone-on-tone layering: different textures and saturations of the same hue. A cream flat-weave base + ivory Persian accent + off-white sheepskin. This sophisticated approach creates depth without color conflict.

  Unexpected Pairings
  Designers are breaking rules: terracotta + sage green, warm cream + deep indigo, mushroom + burnt orange. These combinations feel fresh because they echo natural landscapes—desert meets forest, earth meets sky.

  What's Fading
  Cool greys, stark whites, millennial pink, high-contrast black/white. These feel clinical rather than comforting in our current moment.

  Choosing Your Trend
  Trends inspire, but longevity matters. Ask: Will I love this in 5 years? Does it complement my existing pieces? Does it make me feel good in my space? The best trend is the one that feels like you.`,
    category: "Color Theory",
    date: "Dec 28, 2024",
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    author: "Isabella Chen",
    readTime: "6 min read",
  },
  {
    id: 11,
    title: "Sacred Spaces: Prayer Rugs & Spiritual Design",
    excerpt:
      "Exploring the intersection of faith, function, and beauty in prayer rug traditions.",
    content: `Prayer rugs (sajjadah) represent one of the most profound expressions of rug-making as sacred art. Beyond their functional purpose, they embody centuries of spiritual practice, artistic tradition, and cultural identity.

  Design Language of the Divine
  The mihrab (arch/niche) is the central motif—indicating the direction of Mecca (qibla). This architectural element transforms the rug into a portable sacred space. Above the arch: lamps (divine light), trees of life (paradise), flowers (beauty of creation), geometric perfection (divine order).

  Materials as Prayer
  Wool, silk, cotton—each fiber chosen with intention. Silk prayer rugs for special occasions, wool for daily devotion. The tactile experience connects body to spirit during sujood (prostration). Natural dyes honor the purity of creation.

  Regional Traditions
  Turkish (Ottoman): Classical court elegance, floral sprays, candle motifs, pastel palettes on silk. Persian: Curvilinear arabesques, garden-of-paradise imagery, jewel tones. Caucasian: Bold geometry, stylized motifs, primary colors, tribal vitality. Central Asian: Small scale, repeating patterns, portable for nomadic devotion.

  Symbolic Geometry
  The arch creates a threshold—entering sacred space. Repeating patterns reflect infinite divine attributes. Odd-numbered repeats (3, 5, 7) symbolize divine oneness. Borders frame the sacred space, protecting the prayer within.

  Contemporary Spiritual Design
  Modern prayer rugs honor tradition while embracing contemporary aesthetics. Minimalist mihrabs, muted palettes, sustainable materials. The function remains; the form evolves with reverence.

  Beyond the Rug
  Prayer rug principles inform all sacred space design: orientation, separation from the mundane, beauty as devotion, portability of sacred space. A meditation corner, a yoga mat, a quiet reading nook—all benefit from this wisdom.

  Respectful Appreciation
  If you collect prayer rugs as art: understand their sacred purpose, display respectfully (never on floor in secular spaces), preserve their integrity, honor their spiritual lineage. These aren't decor—they're devotional objects.

  Universal Design Lessons
  Intentional orientation transforms any space. Beauty elevates daily practice. Portable sacredness travels with you. The intersection of function and transcendence creates design of lasting meaning.`,
    category: "Cultural Heritage",
    date: "Dec 20, 2024",
    image: "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
    author: "Sheikh Omar Al-Rashid",
    readTime: "9 min read",
  },
  {
    id: 12,
    title: "Small Space, Big Impact: Rug Strategies for Compact Living",
    excerpt:
      "Expert tips for using rugs to define, expand, and elevate small spaces without overwhelming them.",
    content: `Living small doesn't mean thinking small. Strategic rug choices can visually expand rooms, define zones in open layouts, and add personality without clutter. Here's how to maximize impact in minimal square footage.

  The Scale Rule
  In small spaces, go bigger, not smaller. A rug that's too small chops up the floor visually, making rooms feel smaller. Choose a rug that accommodates all furniture legs—or at least front legs of major pieces. This unifies the space and creates continuity.

  Light Colors Expand
  Cream, ivory, warm white, pale sage—light rugs reflect light and visually push walls outward. They create an airy foundation that makes ceilings feel higher and rooms feel larger. Avoid dark, heavy patterns that visually shrink space.

  Pattern Strategy
  Large-scale patterns with plenty of negative space work better than busy small patterns. A single oversized medallion, wide stripes, or large geometric repeats create movement without visual clutter. The eye travels farther, perceiving more space.

  Zoning Without Walls
  In studio apartments or open plans, rugs define living, dining, sleeping zones without physical barriers. Different but coordinated rugs in each zone create flow while maintaining separation. A runner in the entry, a round rug under dining, a large rectangle in living—all in complementary tones.

  Vertical Thinking
  Runner rugs in narrow hallways, kitchens, bathrooms draw the eye linearly, elongating perceived space. Vertical stripes enhance this effect. Round rugs soften boxy rooms and create organic flow in tight corners.

  Multi-Functional Rugs
  Washable rugs for high-traffic small spaces. Reversible flat-weaves for seasonal flips. Low-pile for easy furniture movement. These practical choices keep small spaces flexible and fresh.

  Furniture Leg Visibility
  Keep some floor visible around the rug's edges (6-12 inches minimum). This frame of flooring creates the perception of boundaries and prevents the rug from feeling like wall-to-wall carpet.

  Mirror & Light Amplification
  Position rugs to catch and reflect natural light. Light-colored rugs near windows bounce light deeper into rooms. Mirrored furniture or decor on rugs amplifies this effect.

  Budget-Friendly Impact
  Large natural fiber rugs (jute, sisal) are affordable and expand space visually. Layer with smaller vintage/accent rugs for personality. This combo delivers high design impact at accessible price points.

  The Psychology of Space
  Small spaces that feel intentional and curated feel larger than cluttered large spaces. Your rug is the anchor—choose it thoughtfully, and your compact home will feel expansive in spirit.`,
    category: "Design Tips",
    date: "Dec 15, 2024",
    image: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
    author: "Emma Nakamura",
    readTime: "6 min read",
  },
];



export const category = [{ name: "Select option", id: "none" },{ id: "prayer-mat", name: "prayer-mat" }];





// ✅ Make sure accessor keys match your actual data keys exactly
export const ProductTableHeader: Column<ProductFormValues>[] = [
  
  {
    header: "Images", 
    accessor: (item)=> {

      const public_id = item?.images?.[0];
      return (

        <OptimizedImage publicId={public_id as string} alt={item.title} width={35} height={45}/>
      )
    }
    
  },
  {
    header: "Title",
    accessor: (item)=>(
      <div className="flex flex-col">
      <span className="font-medium text-gray-900 capitalize">
        {item.title}
      </span>

      <span className="text-xs text-gray-500">
        SKU: {item.sku}
      </span>
    </div>
    )
  },
  // {
  //   header: "Category",
  //   accessor: "category",
  // },
  {
    header: "Price",
    accessor: (item)=> (
      <span>
        {
          (item.onSale === true) &&  (<p className="line-through text-xs bg-red-200 w-fit p-1 rounded-xl text-gray-400">QAR{item.price}</p>)
        }
        <p>

        QAR {item.finalPrice}
        </p>
        </span>
    ),
  },
  {
    header: "Inventory",
    accessor: (item)=> {
      if (item.stock < 2) return (<span>
        <p>{item.stock} in stock
          </p><AdminBadge title="Low stock" status="low" />
        </span>);
      if (item.stock <= 3) return <AdminBadge title={`Low · ${item.stock} left`} status="default" />;
      return <span>{item.stock} in stock</span>;
    },
  },
  // {
  //   header: "Description",
  //   accessor: "description",
  // },
  // {
  //   header: "Size",
  //   // ✅ specs.size is nested, so use function accessor
  //   accessor: (item) => item.specs?.size,
  // },
  // {
  //   header: "Material",
  //   accessor: (item) => item.specs?.material,
  // },
  // {
  //   header: "Country",
  //   accessor: (item) => item.specs?.country,
  // },
  
  {
    header: "Sale",
     accessor: (item) => {
      if (item.onSale) return <AdminBadge title="Active" status="active" />;
      if (item.sale) return <AdminBadge title="Scheduled" status="scheduled" />;
      return <AdminBadge title="No sale" status="default" />;
    },
  },
];


export const priceRanges = [
  { label: "QAR 3000 - QAR 4000 ", minPrice: 3000, maxPrice: 4000 },
  { label: "QAR 4000 - QAR 5500 ", minPrice: 4000, maxPrice: 5500 },
  { label: " QAR 5500 - QAR 7000 ", minPrice: 5500, maxPrice: 7000 },
];

export const sortOptions =[
  { label: "Price: Low → High", value: "price_asc" },
  { label: "Price: High → Low", value: "price_desc" },
  { label: "Newest First", value: "newest" },
]

export const COUNTRIES = [
  { id: "QA", name: "Qatar" },
  { id: "AE", name: "United Arab Emirates" },
  { id: "SA", name: "Saudi Arabia" },
  { id: "KW", name: "Kuwait" },
  { id: "BH", name: "Bahrain" },
  { id: "LB", name: "Lebanon" },
];

export const combinedOptions = [
  {name: "Prayer-Mat", id: 1}
]



type Item = { label: string; href: string; icon: LucideIcon; badgeKey?: "orders" };


 export const SidebarItem: { title: string; items: Item[] }[] = [
  {
    title: "Workspace",
    items: [
      { label: "Overview", href: "/admin", icon: LayoutDashboard },
      { label: "Products", href: "/admin/products", icon: Package },
      { label: "Orders", href: "/admin/orders", icon: ShoppingCart, badgeKey: "orders" },
      { label: "Customers", href: "/admin/customers", icon: Users },
    ],
  },
  {
    title: "Insights",
    items: [
      { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
      { label: "Reports", href: "/admin/reports", icon: FileText },
    ],
  },
  {
    title: "Manage",
    items: [
      { label: "Discounts", href: "/admin/discounts", icon: Tag },
      { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];

