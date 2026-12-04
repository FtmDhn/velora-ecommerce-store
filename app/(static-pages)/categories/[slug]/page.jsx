
import CategoryClient from "./CategoryClient";

export async function generateStaticParams() {
    const response = await fetch(
        "https://dummyjson.com/products/categories"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch categories");
    }

    const categories = await response.json();

    return categories.map((category) => ({
        slug: category.slug,
    }));
}

export default function Page() {
    return <CategoryClient />;
}
