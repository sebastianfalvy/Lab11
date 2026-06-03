import { useTheme } from '../context/ThemeContext';

export function ThemeToggle() {
  // TODO: Obtén theme y toggleTheme del contexto usando useTheme()
  // TODO: Retorna un <button> que muestre "🌙 Dark" si el tema es 'light'
  //       y "☀️ Light" si el tema es 'dark'. Al hacer click, llama toggleTheme()
  const { theme, toggleTheme } = useTheme();
  return <button onClick={toggleTheme}> {theme === 'light' ? '🌙 Dark' : '🌙 Light'} </button>;
}
