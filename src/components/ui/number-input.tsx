import { NumericFormat, type NumericFormatProps } from 'react-number-format';
import { cn } from '@/lib/utils';
import { inputVariants } from './input';
import type { VariantProps } from 'class-variance-authority';

type NumberInputProps =
  & NumericFormatProps
  & VariantProps<typeof inputVariants>;

function NumberInput({
  decimalScale = 2,
  size,
  variant,
  className,
  ...props
}: NumberInputProps) {
  return (
    <NumericFormat
      thousandSeparator="."
      decimalSeparator=","
      className={cn(inputVariants({ size, variant }), className)}
      decimalScale={decimalScale}
      valueIsNumericString={true}
      {...props}
    />
  );
}

NumberInput.displayName = 'NumberInput';

export { NumberInput };
