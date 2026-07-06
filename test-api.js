const axios = require('axios');

const generateSlug = (title) => {
  if (!title) return "";
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // remove non-alphanumeric except spaces and hyphens
    .replace(/[\s_]+/g, "-")  // replace spaces/underscores with hyphens
    .replace(/-+/g, "-");     // remove duplicate hyphens
};

const run = async () => {
  try {
    const response = await axios.get("https://crconidigital.com/backend/api/case-studies/list.php?page=1&limit=100");
    console.log("List Response Status:", response.status);
    console.log("List Data Success:", response.data.success);
    if (response.data && response.data.data) {
      console.log("Total Case Studies:", response.data.data.length);
      for (const item of response.data.data) {
        const slug = generateSlug(item.title);
        console.log(`ID: ${item.id} | Slug: ${slug} | Title: ${item.title}`);
        
        // Let's test fetchCaseStudyById for the first one
        const detailRes = await axios.get(`https://crconidigital.com/backend/api/case-studies/details.php?id=${item.id}`);
        console.log(`Detail for ${item.id}: Success=${detailRes.data.success}, hasContent=${!!detailRes.data.data?.content}`);
      }
    }
  } catch (err) {
    console.error("Error:", err.message);
  }
};

run();
