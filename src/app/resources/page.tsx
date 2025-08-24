import ResourceLibrary from '@/components/resources/resource-library';

export default function ResourcesPage() {
  return (
    <section id="resources" className="py-20 bg-slate-100 dark:bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Explore Learning Resources
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Find videos, articles, and exercises. Use the filters to narrow
            your search.
          </p>
        </div>
        <ResourceLibrary />
      </div>
    </section>
  );
}
