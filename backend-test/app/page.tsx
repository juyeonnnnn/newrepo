import { searchDorms, getDormListings } from "@/services/dorms/dormActions";
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal } from "react";

export default async function TestSearchPage() {
  const keyword = "UPLB";

  // Call your search function
  const results = await searchDorms(keyword);
  console.log("Search results:", results);

  //const dorms = await getDormListings();
  const dorms = getDormListings({
    minPrice: 2000,
    maxPrice: 8000,
    propertyType: "Dormitory",
    status: "Available"
  });
  console.log("Dorm listings:", dorms);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Test Dorm Search</h1>
      <p>
        Search keyword: <strong>{keyword}</strong>
      </p>

      {results.length === 0 ? (
        <p>No search results found.</p>
      ) : (
        <ul>
          {results.map((dorm) => (
            <li
              key={dorm.property_id}
              style={{ marginBottom: "1rem", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "6px" }}
            >
              <h3>{dorm.property_name}</h3>
              <p><strong>Address:</strong> {dorm.address}</p>
              <p><strong>Type:</strong> {dorm.property_type}</p>
              <p><strong>Status:</strong> {dorm.status}</p>
              <p><strong>Price:</strong> ₱{dorm.price_range}</p>
              <p><strong>Description:</strong> {dorm.description}</p>
            </li>
          ))}
        </ul>
      )}

      <h1 style={{ marginTop: "2rem" }}>All Dorm Listings</h1>
      {(await dorms).length === 0 ? (
        <p>No dorm listings found.</p>
      ) : (
        <ul>
          {(await dorms).map((dorm: { property_id: Key | null | undefined; property_name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; address: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; property_type: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; status: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; price_range: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; description: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }) => (
            <li
              key={dorm.property_id}
              style={{ marginBottom: "1rem", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "6px" }}
            >
              <h3>{dorm.property_name}</h3>
              <p><strong>Address:</strong> {dorm.address}</p>
              <p><strong>Type:</strong> {dorm.property_type}</p>
              <p><strong>Status:</strong> {dorm.status}</p>
              <p><strong>Price:</strong> ₱{dorm.price_range}</p>
              <p><strong>Description:</strong> {dorm.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}