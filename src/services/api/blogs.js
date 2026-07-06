import axios from "./axiosInstance";

// Helper to generate a URL-safe slug from a title
export const generateSlug = (title) => {
  if (!title) return "";
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // remove non-alphanumeric except spaces and hyphens
    .replace(/[\s_]+/g, "-")  // replace spaces/underscores with hyphens
    .replace(/-+/g, "-");     // remove duplicate hyphens
};

// Format SQL datetime 'YYYY-MM-DD HH:MM:SS' to 'Month DD, YYYY'
const formatDate = (dateString) => {
  if (!dateString) return "";
  try {
    const date = new Date(dateString.replace(/-/g, "/"));
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch (e) {
    return dateString;
  }
};

// Fetch all blogs
export const fetchBlogs = async () => {
  try {
    const response = await axios.get("/blogs/list.php?page=1&limit=100");
    if (response.data && response.data.success) {
      return response.data.data.map((blog) => ({
        id: blog.id,
        slug: generateSlug(blog.title),
        title: blog.title,
        description: blog.content, // 'content' from list API acts as description summary
        content: blog.content, // raw content
        date: formatDate(blog.created_at),
        author: blog.author || "crconi digital",
        image: blog.cover_image,
        tags: blog.tags || [],
        readTime: blog.read_time,
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
};

// Fetch a single blog by ID
export const fetchBlogById = async (id) => {
  try {
    const response = await axios.get(`/blogs/details.php?id=${id}`);
    if (response.data && response.data.success) {
      const blog = response.data.data;
      return {
        id: blog.id,
        slug: generateSlug(blog.title),
        title: blog.title,
        description: blog.content,
        content: blog.content,
        date: formatDate(blog.created_at),
        author: blog.author || "crconi digital",
        image: blog.cover_image,
        tags: blog.tags || [],
        readTime: blog.read_time,
        gallery: blog.gallery || [], // support dynamic gallery images if returned
      };
    }
    return null;
  } catch (error) {
    console.error(`Error fetching blog details for ID ${id}:`, error);
    return null;
  }
};

// Fetch single blog by slug
export const getSingleBlog = async (slug) => {
  if (!slug) return null;
  const decodedSlug = decodeURIComponent(slug).toLowerCase().trim();
  const allBlogs = await fetchBlogs();
  const found = allBlogs.find((blog) => {
    if (!blog.slug) return false;
    return blog.slug.toLowerCase().trim() === decodedSlug;
  });
  if (!found) return null;
  
  const detailed = await fetchBlogById(found.id);
  return detailed || found;
};

// Fetch all slugs for static generation
export const getAllBlogSlugs = async () => {
  const allBlogs = await fetchBlogs();
  return allBlogs.map((blog) => ({ slug: blog.slug }));
};
