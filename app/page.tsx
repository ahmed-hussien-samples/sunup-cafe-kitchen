export default function Home() {
  return (
    <main>
      <meta httpEquiv="refresh" content="0;url=/en/" />
      <link rel="canonical" href="/en/" />
      <script dangerouslySetInnerHTML={{ __html: "location.replace('/en/'+location.search+location.hash);" }} />
      <p>Continue to <a href="/en/">Sunup Café</a>.</p>
    </main>
  );
}
