import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

const inputVariants = cva(
  cn(
    'flex w-full bg-background truncate',
    'text-sm',
    'ring-offset-background',
    'file:border-0 file:bg-transparent file:text-sm file:font-medium file:pointer-events-none file:cursor-pointer',
    'placeholder:font-light placeholder:text-muted-foreground',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    'disabled:opacity-50',
  ),
  {
    variants: {
      variant: {
        default:
          'rounded-md border border-input',
      },
      size: {
        default: 'h-10 px-3 py-2',
      },
    },
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
  },
);

type InputProps =
  & VariantProps<typeof inputVariants>
  & ComponentProps<'input'>;

function Input({
  className,
  type,
  size,
  variant,
  ...props
}: InputProps) {
  return (
    <input
      type={type}
      className={cn(inputVariants({ variant, size }), className)}
      data-slot="input"
      {...props}
    />
  );
}

export {
  Input,
  inputVariants,
};
