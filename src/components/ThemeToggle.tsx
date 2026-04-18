import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

type ThemeToggleProps = {
  /** Light text/icon (e.g. on transparent hero nav) */
  variant?: 'onDark' | 'onLight';
  className?: string;
};

export default function ThemeToggle({ variant = 'onLight', className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const onDark = variant === 'onDark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className={[
        'inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0d9b6e] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950',
        onDark
          ? 'border border-white/25 bg-white/10 text-white hover:bg-white/20'
          : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {isDark ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
    </button>
  );
}
