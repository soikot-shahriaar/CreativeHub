// Apps data
const apps = [
  {
    name: "PixelMaster",
    icon: "bi-image",
    iconColor: "text-primary",
    description: "Advanced image editing and composition",
    category: "creative",
    recent: true,
    new: false,
    progress: 100,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
  },
  {
    name: "VectorPro",
    icon: "bi-brush",
    iconColor: "text-warning",
    description: "Professional vector graphics creation",
    category: "creative",
    recent: true,
    new: false,
    progress: 100,
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
  },
  {
    name: "VideoStudio",
    icon: "bi-camera-video",
    iconColor: "text-danger",
    description: "Cinematic video editing and production",
    category: "video",
    recent: true,
    new: false,
    progress: 100,
    image:
      "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80",
  },
  {
    name: "MotionFX",
    icon: "bi-stars",
    iconColor: "text-info",
    description: "Stunning visual effects and animations",
    category: "video",
    recent: false,
    new: false,
    progress: 100,
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
  },
  {
    name: "PageCraft",
    icon: "bi-layers",
    iconColor: "text-danger",
    description: "Professional page design and layout",
    category: "creative",
    recent: false,
    new: false,
    progress: 100,
    image:
      "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&q=80",
  },
  {
    name: "UXFlow",
    icon: "bi-grid",
    iconColor: "text-purple",
    description: "Intuitive user experience design",
    category: "design",
    recent: false,
    new: true,
    progress: 85,
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&q=80",
  },
  {
    name: "PhotoLab",
    icon: "bi-camera",
    iconColor: "text-success",
    description: "Advanced photo editing and organization",
    category: "photography",
    recent: false,
    new: false,
    progress: 100,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
  },
  {
    name: "WebCanvas",
    icon: "bi-code-slash",
    iconColor: "text-success",
    description: "Web design and development",
    category: "web",
    recent: false,
    new: true,
    progress: 70,
    image:
      "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
  },
  {
    name: "3DStudio",
    icon: "bi-box",
    iconColor: "text-primary",
    description: "3D modeling and rendering",
    category: "3d",
    recent: false,
    new: true,
    progress: 60,
    image:
      "https://images.unsplash.com/photo-1617791160536-598cf32026fb?w=800&q=80",
  },
];

// Files data
const recentFiles = [
  {
    name: "Brand Redesign.pxm",
    app: "PixelMaster",
    modified: "2 hours ago",
    icon: "bi-image",
    iconColor: "text-primary",
    shared: true,
    size: "24.5 MB",
    collaborators: 3,
    thumbnail:
      "https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=800&q=80",
  },
  {
    name: "Company Logo.vec",
    app: "VectorPro",
    modified: "Yesterday",
    icon: "bi-brush",
    iconColor: "text-warning",
    shared: true,
    size: "8.2 MB",
    collaborators: 2,
    thumbnail:
      "https://images.unsplash.com/photo-1629429407759-01cd3d7cfb38?w=800&q=80",
  },
  {
    name: "Product Launch Video.vid",
    app: "VideoStudio",
    modified: "3 days ago",
    icon: "bi-camera-video",
    iconColor: "text-danger",
    shared: false,
    size: "1.2 GB",
    collaborators: 0,
    thumbnail:
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800&q=80",
  },
  {
    name: "UI Animation.mfx",
    app: "MotionFX",
    modified: "Last week",
    icon: "bi-stars",
    iconColor: "text-info",
    shared: true,
    size: "345 MB",
    collaborators: 4,
    thumbnail:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
  },
];

// Projects data
const projects = [
  {
    name: "Website Redesign",
    description: "Complete overhaul of company website",
    progress: 75,
    dueDate: "June 15, 2025",
    members: 4,
    files: 23,
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
  },
  {
    name: "Mobile App Launch",
    description: "Design and assets for new mobile application",
    progress: 60,
    dueDate: "July 30, 2025",
    members: 6,
    files: 42,
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80",
  },
  {
    name: "Brand Identity",
    description: "New brand guidelines and assets",
    progress: 90,
    dueDate: "May 25, 2025",
    members: 3,
    files: 18,
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
  },
  {
    name: "Marketing Campaign",
    description: "Summer promotion materials",
    progress: 40,
    dueDate: "August 10, 2025",
    members: 5,
    files: 31,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  },
];

// Tutorials data
const tutorials = [
  {
    title: "Mastering Digital Illustration",
    description: "Learn advanced techniques for creating stunning digital art",
    duration: "1h 45m",
    level: "Advanced",
    instructor: "Sarah Chen",
    category: "Illustration",
    views: "24K",
    image:
      "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&q=80",
  },
  {
    title: "UI/UX Design Fundamentals",
    description: "Essential principles for creating intuitive user interfaces",
    duration: "2h 20m",
    level: "Intermediate",
    instructor: "Michael Rodriguez",
    category: "Design",
    views: "56K",
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&q=80",
  },
  {
    title: "Video Editing Masterclass",
    description: "Professional techniques for cinematic video editing",
    duration: "3h 10m",
    level: "Advanced",
    instructor: "James Wilson",
    category: "Video",
    views: "32K",
    image:
      "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80",
  },
];

// Community posts data
const communityPosts = [
  {
    title: "Gradient Color Trends in 2025",
    author: "Emma Johnson",
    authorImage: "https://randomuser.me/api/portraits/women/32.jpg",
    date: "2 days ago",
    likes: 248,
    comments: 42,
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    category: "Design Trends",
    tags: ["color", "gradient", "trends"],
  },
  {
    title: "Creating Realistic Textures in PixelMaster",
    author: "Marcus Chen",
    authorImage: "https://randomuser.me/api/portraits/men/45.jpg",
    date: "1 week ago",
    likes: 187,
    comments: 23,
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
    category: "Tutorials",
    tags: ["texture", "pixelmaster", "tutorial"],
  },
  {
    title: "My Product Design Process",
    author: "Sophia Williams",
    authorImage: "https://randomuser.me/api/portraits/women/68.jpg",
    date: "2 weeks ago",
    likes: 352,
    comments: 47,
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&q=80",
    category: "Process",
    tags: ["product", "design", "process"],
  },
  {
    title: "Animation Principles for UI Designers",
    author: "David Kim",
    authorImage: "https://randomuser.me/api/portraits/men/22.jpg",
    date: "3 weeks ago",
    likes: 421,
    comments: 36,
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80",
    category: "UI Design",
    tags: ["animation", "ui", "motion"],
  },
];
