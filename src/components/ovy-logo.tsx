const WAVE_HEIGHTS = [40, 100, 60, 85, 50];

/**
 * Marca "Ovy" animada — o mesmo logotipo usado na landing page (O + barrinhas
 * de onda sonora + "vy"), em vez do PNG estático. Funciona em qualquer fundo:
 * passe `textClassName` para a cor das letras e `barClassName` para o
 * gradiente das barrinhas.
 */
export function OvyLogo({
  className = "",
  textClassName = "text-ovy-navy",
  barClassName = "bg-gradient-to-b from-ovy-navy to-ovy-violet",
  textSize = "text-lg",
  barHeight = "h-4",
}: {
  className?: string;
  textClassName?: string;
  barClassName?: string;
  textSize?: string;
  barHeight?: string;
}) {
  return (
    <span className={`inline-flex items-center font-extrabold leading-none ${textSize} ${className}`}>
      <span className={textClassName}>O</span>
      <span className={`mx-[3px] mb-[2px] inline-flex items-end gap-[2px] ${barHeight}`}>
        {WAVE_HEIGHTS.map((height, index) => (
          <span
            key={index}
            className={`ovy-wave-bar w-[2px] rounded-full ${barClassName}`}
            style={{ height: `${height}%`, animationDelay: `${index * 0.1}s` }}
          />
        ))}
      </span>
      <span className={textClassName}>vy</span>
    </span>
  );
}
