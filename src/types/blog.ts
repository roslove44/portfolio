export type BlogPost = {
	slug: string;
	title: string;
	date: string;
	updatedAt?: string;
	description: string;
	/** Shorter title and description for search results, when the real ones are too long for Google (about 60 and 160 characters) */
	seoTitle?: string;
	seoDescription?: string;
	tags: string[];
	cover?: string;
};

export type BlogPostWithContent = BlogPost & {
	content: string;
};
