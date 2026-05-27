import posts from "../mock/posts.json";
import { fakeFetch } from "../api/fakeApi";

export const getPosts = async() => {
    const response = await fakeFetch(posts);
    return response;
};