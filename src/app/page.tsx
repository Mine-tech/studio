"use client";

import { useState, useEffect, useCallback, useTransition } from "react";
import { getQuote } from "./actions";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { CurateMotivationalQuoteOutput } from "@/ai/flows/curate-motivational-quote";

const AppLogo = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-8 w-8 text-primary"
      aria-hidden="true"
    >
      <path d="M10.156,1.422c1.866-1.896,4.904-1.896,6.77,0l4.652,4.721c1.866,1.895,1.866,4.975,0,6.871l-4.652,4.721 c-1.866,1.896-4.904-1.896-6.77,0L5.504,13.014c-1.866-1.896-1.866-4.976,0-6.871L10.156,1.422z M8.32,11.592L3.668,6.871 c-1.12-1.138-1.12-2.984,0-4.122l-0.001-0.001c1.12-1.138,2.937-1.138,4.057,0l4.652,4.721L8.32,11.592z" />
    </svg>
);


export default function Home() {
  const [quoteData, setQuoteData] = useState<CurateMotivationalQuoteOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, startTransition] = useTransition();
  const { toast } = useToast();

  const fetchQuote = useCallback(() => {
    startTransition(async () => {
      try {
        const result = await getQuote();
        setQuoteData(result);
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error fetching quote",
          description: error instanceof Error ? error.message : String(error),
        });
      } finally {
        setIsLoading(false);
      }
    });
  }, [toast]);

  useEffect(() => {
    fetchQuote();
    const intervalId = setInterval(fetchQuote, 10000);
    return () => clearInterval(intervalId);
  }, [fetchQuote]);

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body sm:p-6 md:p-8">
      <header className="absolute top-6 left-6 flex items-center gap-3 sm:top-8 sm:left-8">
        <AppLogo />
        <h1 className="text-2xl font-headline font-bold text-foreground sm:text-3xl">
          MotivateNow
        </h1>
      </header>

      <main className="w-full max-w-3xl">
        <Card className="w-full overflow-hidden rounded-xl bg-card shadow-2xl transition-all duration-300 ease-in-out hover:shadow-primary/20">
          <CardContent className="flex min-h-[25rem] animate-fade-in items-center justify-center p-6 sm:p-10">
            {isLoading ? (
              <Loader2 className="h-16 w-16 animate-spin text-primary" aria-label="Loading quote" />
            ) : (
              <blockquote className="w-full text-center">
                {quoteData?.quote && (
                  <p className="font-headline text-2xl font-medium italic text-card-foreground sm:text-3xl lg:text-4xl">
                    &ldquo;{quoteData.quote}&rdquo;
                  </p>
                )}
                {quoteData?.author && (
                  <footer className="mt-8 text-right text-base text-muted-foreground sm:text-lg">
                    &mdash; {quoteData.author}
                  </footer>
                )}
              </blockquote>
            )}
          </CardContent>
          <CardFooter className="flex justify-center border-t border-border bg-muted/50 p-4 sm:justify-end">
            <Button onClick={fetchQuote} disabled={isRefreshing} size="lg">
              {isRefreshing ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <RefreshCw className="mr-2 h-5 w-5" />
              )}
              <span>New Quote</span>
            </Button>
          </CardFooter>
        </Card>
      </main>

      <footer className="absolute bottom-6 text-center text-sm text-muted-foreground">
        <p>A new quote is fetched every 10 seconds. Or click the button!</p>
      </footer>
    </div>
  );
}
