
import ProductClient from "./ProductClient";

export async function generateStaticParams() {
    const response = await fetch(
        "https://dummyjson.com/products?limit=0"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }

    const data = await response.json();

    return data.products.map((product) => ({
        slug: String(product.id),
    }));
}

export default function Page() {
    return <ProductClient />;
}
