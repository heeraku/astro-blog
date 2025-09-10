import { createClient, type MicroCMSQueries } from "microcms-js-sdk";

const client = createClient({
  serviceDomain: import.meta.env.SERVICE_DOMAIN,
  apiKey: import.meta.env.API_KEY,
});

export type Blog = {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  revisedAt: string;
  title?: string;
  content?: string;
};

export type BlogResponse = {
  totalCount: number;
  offset: number;
  limit: number;
  contents: Blog[];
};

//queries에 ?를 붙이면 있어도 없어도 되는 것이 된다.
export const getBlogs = async (queries?: MicroCMSQueries) => {
  const blogList = await client.get<BlogResponse>({
    endpoint: "blogs",
    queries,
  });

  return blogList;
};

export const getBlogDetail = async (
  blogId: string,
  queries?: MicroCMSQueries
) => {
  const blog = await client.getListDetail<Blog>({
    endpoint: "blogs",
    contentId: blogId,
    queries,
  });

  return blog;
};
