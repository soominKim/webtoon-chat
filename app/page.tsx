import { getWebtoons } from "@/lib/data";
import { WebtoonList } from "@/components/WebtoonList";
import { Chatbot } from "@/components/Chatbot";

export const dynamic = 'force-dynamic';

export default function Home() {
  const webtoons = getWebtoons();

  return (
    <main className="min-h-screen bg-background relative">
      <div className="container mx-auto px-4 py-8 pb-24">
        <header className="mb-8 text-center space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Webtoon Chat
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover your next favorite webtoon with our AI-powered recommendation assistant.
          </p>
        </header>

        <WebtoonList initialWebtoons={webtoons} />
      </div>
      <Chatbot />
    </main>
  );
}
