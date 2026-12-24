
type Props = {
  name: string;
  className?: string;
  alt?: string;
};

export default function Illustration({
  name,
  className = '',
  alt = '',
}: Props) {
  return (
    <img
      src={`/illustrations/${name}.png`}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      className={`illustration ${className}`}
      draggable={false}
    />
  );
}
