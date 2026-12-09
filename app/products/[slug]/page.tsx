
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main>
      <section>
        <div>
          <Link href="/">← На головну</Link>

          <h1>{product.name}</h1>

          <p>{product.description}</p>

          <ul>
            {product.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>

          <a href="#contacts">Замовити</a>
        </div>

        <div>
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={600}
            style={{
              width: "100%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </div>
      </section>

      <section id="contacts">
        <h2>Замовити товар</h2>
        <p>Тут розмістимо форму оформлення замовлення.</p>
      </section>
    </main>
  );
}
