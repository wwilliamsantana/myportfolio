import "@fontsource/unifrakturmaguntia/400.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/crimson-text/400.css";
import "@fontsource/crimson-text/700.css";
import "./paper.css";
export const metadata = {
  title: "O Profeta Diário | William Santana",
  description:
    "A edição de portfólio de William Santana, desenvolvedor de software em Aracaju.",
};
export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

