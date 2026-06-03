export function formatPrice(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return String(value ?? '');
  const hasDecimals = n % 1 !== 0;
  return (
    '$' +
    n.toLocaleString('es-CL', {
      minimumFractionDigits: hasDecimals ? 2 : 0,
      maximumFractionDigits: 2,
    })
  );
}
