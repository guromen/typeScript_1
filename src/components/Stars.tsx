import { Star } from "./Star";

type StarsProps = {
  count: number;
};

export function Stars({ count = 0 }: StarsProps) {
  if (typeof count !== "number" || count < 1 || count > 5) {
    return ;
  }

  return (
    <ul className="card-body-stars u-clearfix">
      {Array.from({ length: count }, (_, i) => (
        <Star key={i} />
      ))}
    </ul>
  );
}