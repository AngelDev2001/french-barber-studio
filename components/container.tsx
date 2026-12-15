import { cn } from '@/lib/utils';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'compact' | 'narrow';
  as?: 'div' | 'nav';
}

const SIZE_CLASSES = {
  default: 'max-w-[1400px]', // 1400px (estándar shadcn / pantallas grandes)
  compact: 'max-w-7xl', // 1280px
  narrow: 'max-w-5xl', // 1024px (ideal para formularios o el booking wizard)
};

export function Container({
  size = 'default',
  as: Component = 'div',
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-6 sm:px-8 lg:px-12',
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
