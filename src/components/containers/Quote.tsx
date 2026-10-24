import { cn } from "cn";

type Props = {
  background?: 'none' | 'light'
  children: React.ReactNode;
};

/**
 * @param background The background style for the quote, either 'none' or 'light'.
 * @returns A blockquote element styled according to the background prop, containing the children content.
 */

function Quote({ background = 'none', children }: Props) {

  const BgClass = background === 'light' ? 'bg-light' : ''; 

  return (
    <blockquote
      className={cn(
        'mt-1 ps-2 border-l-3 border-muted text-sm text-muted-foreground',
        BgClass
      )}
    >
      {children}
    </blockquote>
  );
}

export default Quote;