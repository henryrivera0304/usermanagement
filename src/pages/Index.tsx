import React from "react";
import GradientSpotlight from "@/components/branding/GradientSpotlight";
import UserList from "@/components/users/UserList";
import { Button } from "@/components/ui/button";

const Index = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Simple User Management",
    description: "A simple, Figma-inspired user management UI with add, edit, delete, and search.",
    url: "/",
  };

  return (
    <div className="relative min-h-screen bg-background">
      <header className="container mx-auto py-14">
        <div className="relative overflow-hidden rounded-2xl border p-8 md:p-12" style={{ boxShadow: "var(--shadow-elegant)" }}>
          <GradientSpotlight />
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Simple User Management</h1>
            <p className="text-lg text-muted-foreground mb-6">Create, edit, and manage your team with a clean, Figma-inspired interface.</p>
            <div className="flex items-center gap-2">
              <Button asChild variant="hero" size="lg">
                <a href="#users">Get started</a>
              </Button>
            </div>
          </div>
        </div>
      </header>
      <main id="users" className="container mx-auto pb-16">
        <section aria-labelledby="users-heading" className="space-y-6">
          <h2 id="users-heading" className="sr-only">User list</h2>
          <UserList />
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
};

export default Index;

