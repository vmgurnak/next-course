type Params = { tag?: string; curs?: string };

export default async function TestPage({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const { tag } = await searchParams;
  const { curs } = await searchParams;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Query parameters:
        <p>{!!tag && `tag:${tag}`}</p>
        <p>{!!curs && `curs:${curs}`}</p>
      </h1>
    </div>
  );
}
