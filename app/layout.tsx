import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Биохимия | Агентический конспект',
  description: 'Структурированное пособие по ключевым биохимическим вопросам: мембранный транспорт, цикл Кребса, мальтоза, гликоген и регуляция гликолиза.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
