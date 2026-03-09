import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <div>hello, next.js!</div>
      <Link href="/housing_gallery_page">Go to Housing Gallery</Link>
      <div><Link href="/interactivemap">Go to Interactive Map</Link></div>
    </div>
  );
}
