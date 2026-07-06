// src/services/api/index.js

import * as home from "./home";
import * as caseStudies from "./caseStudies";
import * as blogs from "./blogs";
import * as faqs from "./faqs";
import * as pageContent from "./pageContent";

const api = {
  home,
  caseStudies,
  blogs,
  faqs,
  pageContent
};

export default api;
