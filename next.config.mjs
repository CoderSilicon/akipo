/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Serve the files in public/objects as they are, rather than running them
    // through the optimizer. The optimizer re-encodes to progressive JPEG,
    // which paints in passes — a lazy image caught mid-decode shows as a clean
    // top and a band of garbage underneath, and that is very visible on a page
    // whose whole point is images drifting into view. It also generates a
    // srcset for widths no object ever reaches: the largest one is about a
    // third of the viewport. The source files are already baseline JPEG,
    // correctly sized and under 200kb.
    unoptimized: true,
  },
}

export default nextConfig
