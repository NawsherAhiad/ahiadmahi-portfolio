import Link from "next/link";

export default function PageHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="page-heading">
      <div className="breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        {title}
      </div>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
