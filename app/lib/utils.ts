export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export function formatPriceMinor(minorAmount: number, currency: string = 'INR'): string {
  const majorAmount = minorAmount / 100;
  return `${currency} ${majorAmount.toFixed(2)}`;
}

export function formatPackSize(value: number, unit: string): string {
  return `${value} ${unit}`;
}