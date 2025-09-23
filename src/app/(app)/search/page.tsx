'use client';
import {useState} from 'react';
import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
import {Search as SearchIcon, Loader2, BrainCircuit} from 'lucide-react';
import {semanticDocumentSearch} from '@/ai/flows/semantic-document-search';
import {MOCK_DOCUMENTS} from '@/lib/mock-data';
import {DocumentCard} from '@/components/document-card';
import {Document} from '@/types';

type SearchResult = {
  documentId: string;
  summary: string;
  relevanceScore: number;
};

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsLoading(true);
    setResults([]);
    try {
      // In a real app, the response from the AI flow would be used.
      // Here we simulate it and match with mock data.
      const response = await semanticDocumentSearch({query});
      // For demonstration, we'll just show all mock documents as if they are the results.
      const searchResults = response.results.map(res => ({
        ...res,
        document: MOCK_DOCUMENTS.find(doc => doc.id === res.documentId) || MOCK_DOCUMENTS[0]
      }));
      setResults(searchResults as any); // a bit of a hack for demo
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // For demonstration purposes, we will return some mock results
  const mockSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsLoading(true);
    setTimeout(() => {
      const mockResults = MOCK_DOCUMENTS.filter(doc => doc.title.toLowerCase().includes(query.toLowerCase()) || doc.summary.toLowerCase().includes(query.toLowerCase()))
      .map(doc => ({
        documentId: doc.id,
        summary: doc.summary,
        relevanceScore: Math.random(),
      }));

      setResults(mockResults);
      setIsLoading(false);
    }, 1000);
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Smart Search</h1>
        <p className="text-muted-foreground">
          Find documents with semantic search, powered by AI.
        </p>
      </header>
      <form onSubmit={mockSearch} className="flex gap-2">
        <Input
          type="search"
          placeholder="Search for policy updates, project plans..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="animate-spin" />
          ) : (
            <SearchIcon />
          )}
          <span className="ml-2">Search</span>
        </Button>
      </form>

      {isLoading && (
         <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
             {[...Array(3)].map((_, i) => (
                <div key={i} className="rounded-lg border bg-card p-4 space-y-3 animate-pulse">
                    <div className="h-5 w-3/4 rounded bg-muted"></div>
                    <div className="space-y-2">
                        <div className="h-3 w-full rounded bg-muted"></div>
                        <div className="h-3 w-5/6 rounded bg-muted"></div>
                    </div>
                </div>
             ))}
         </div>
      )}

      {!isLoading && results.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Search Results</h2>
           <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.map(result => {
                const doc = MOCK_DOCUMENTS.find(d => d.id === result.documentId)
                return doc ? <DocumentCard key={doc.id} document={doc} /> : null;
            })}
          </div>
        </div>
      )}
       {!isLoading && results.length === 0 && query && (
        <div className="col-span-full flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
            <SearchIcon className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No Results Found</h3>
            <p className="mb-4 mt-2 text-sm text-muted-foreground">
              Your search for "{query}" did not return any results.
            </p>
        </div>
      )}
      {!isLoading && results.length === 0 && !query && (
         <div className="text-center py-16 rounded-lg border-2 border-dashed">
          <BrainCircuit className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">Search Across Your Knowledge Base</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Use natural language to find the documents you need.
          </p>
        </div>
      )}
    </div>
  );
}
