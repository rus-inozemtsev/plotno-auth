/**
 * @see https://nextjs.org/docs/app/api-reference/components/image#src
 */
import type { StaticImageData } from "next/image";
import dreva from "@/images/products/dreva.svg";
import kolas from "@/images/products/kolas.svg";
import skarb from "@/images/products/skarb.svg";
import sontsa from "@/images/products/sontsa.svg";
import vada from "@/images/products/vada.svg";

/** Products that use the account, with their icons. */
const products: [name: string, icon: StaticImageData][] = [
  ["Sontsa", sontsa],
  ["Kolas", kolas],
  ["Dreva", dreva],
  ["Skarb", skarb],
  ["Vada", vada],
];

/** Icons and names of the products that use the account. */
export function ProductList() {
  return (
    <ul className="-mt-2 flex gap-4 xs:gap-6">
      {products.map(([name, icon]) => (
        <li key={name} className="flex shrink-0 flex-col gap-1 text-sm">
          <img alt="" className="size-10 shrink-0" src={icon.src} />
          {name}
        </li>
      ))}
    </ul>
  );
}
