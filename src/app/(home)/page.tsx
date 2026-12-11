import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center text-center flex-1 px-6">
      <h1 className="text-3xl font-bold mb-4">KwikTalk</h1>
      <p className="mb-6">Documentation de la plateforme WhatsApp KwikTalk.</p>
      <p>
        <Link href="/docs" className="font-medium underline">
          Ouvrir la documentation
        </Link>{' '}
        ou{' '}
        <Link href="/en/docs" className="font-medium underline">
          read it in English
        </Link>
        .
      </p>
    </div>
  );
}
