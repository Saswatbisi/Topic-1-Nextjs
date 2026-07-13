export async function GET() {
  const features = [
    { 
      id: 1, 
      tag: "Rendering", 
      title: "Server Components (RSC)", 
      desc: "Components execute on the server by default. Reduces browser bundle sizes and shifts computations away from client devices." 
    },
    { 
      id: 2, 
      tag: "Navigation", 
      title: "File-based Routing", 
      desc: "Folder structures automatically define URL paths. Features like layouts and loading boundaries are inherited recursively." 
    },
    { 
      id: 3, 
      tag: "Speed", 
      title: "Optimized Image Rendering", 
      desc: "Natively resize, optimize formats, and lazy load assets on-the-fly to prevent Cumulative Layout Shifts (CLS)." 
    },
    { 
      id: 4, 
      tag: "Routing", 
      title: "API Routes & Handlers", 
      desc: "Implement back-end Node.js serverless functions in the same codebase using standard request/response objects." 
    },
    { 
      id: 5, 
      tag: "DevEx", 
      title: "Fast Refresh Preview", 
      desc: "Instantly preview modifications during local development without resetting state timers or interactive hooks." 
    }
  ];

  // Introduce a slight delay (e.g. 300ms) to make the loader visual checkable
  await new Promise(resolve => setTimeout(resolve, 400));

  return Response.json(features);
}
