"use server";

const INSTAGRAM_ACCOUNT = "menzohub.jbp_official";

export async function getInstagramPosts() {
    const token = process.env.INSTAGRAM_ACCESS_TOKEN;

    if (!token) {
        return { success: false, posts: [], error: "No Instagram token configured" };
    }

    try {
        const response = await fetch(
            `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&access_token=${token}&limit=8`,
            { next: { revalidate: 3600 } } // Cache for 1 hour
        );

        if (!response.ok) {
            throw new Error(`Instagram API error: ${response.status}`);
        }

        const data = await response.json();

        const posts = data.data?.map((post: any) => ({
            id: post.id,
            caption: post.caption || "",
            mediaType: post.media_type, // IMAGE, VIDEO, CAROUSEL_ALBUM
            mediaUrl: post.media_type === "VIDEO" ? post.thumbnail_url : post.media_url,
            permalink: post.permalink,
            timestamp: post.timestamp,
        })) || [];

        return { success: true, posts };
    } catch (error: any) {
        console.error("Error fetching Instagram posts:", error);
        return { success: false, posts: [], error: error.message };
    }
}

export async function getInstagramProfile() {
    return {
        username: INSTAGRAM_ACCOUNT,
        profileUrl: `https://www.instagram.com/${INSTAGRAM_ACCOUNT}/`,
    };
}
