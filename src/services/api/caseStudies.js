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

// Fetch all case studies
export const fetchCaseStudies = async () => {
  try {
    const response = await axios.get("/case-studies/list.php?page=1&limit=100");
    if (response.data && response.data.success) {
      return response.data.data.map((item) => {
        const slug = generateSlug(item.title);
        return {
          id: item.id,
          slug,
          image: item.cover_image,
          title: item.title,
          desc: item.content, // 'content' from list API acts as description summary
          link: `/case-studies/${slug}`, // link to dynamic details page
          category: item.category,
          client: item.client,
          year: item.year,
        };
      });
    }
    return [];
  } catch (error) {
    console.error("Error fetching case studies:", error);
    return [];
  }
};

// Fetch a single case study by ID
export const fetchCaseStudyById = async (id) => {
  try {
    const response = await axios.get(`/case-studies/details.php?id=${id}`);
    if (response.data && response.data.success) {
      const item = response.data.data;
      return {
        id: item.id,
        slug: generateSlug(item.title),
        image: item.cover_image,
        title: item.title,
        desc: item.content,
        category: item.category,
        client: item.client,
        year: item.year,
        created_at: item.created_at,
        gallery: item.gallery || [], // optional support for multiple case study images
      };
    }
    return null;
  } catch (error) {
    console.error(`Error fetching case study details for ID ${id}:`, error);
    return null;
  }
};

// Fetch a single case study by slug
export const getSingleCaseStudy = async (slug) => {
  if (!slug) return null;
  const decodedSlug = decodeURIComponent(slug).toLowerCase().trim();
  const allCases = await fetchCaseStudies();
  const found = allCases.find((item) => {
    if (!item.slug) return false;
    return item.slug.toLowerCase().trim() === decodedSlug;
  });
  if (!found) return null;
  
  const detailed = await fetchCaseStudyById(found.id);
  return detailed || found;
};

// Fetch all case study slugs for static params
export const getAllCaseStudySlugs = async () => {
  const allCases = await fetchCaseStudies();
  return allCases.map((item) => ({ slug: item.slug }));
};

