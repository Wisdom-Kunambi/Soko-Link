
import { StorefrontHeader } from "./StorefrontHeader";
import { StorefrontFooter } from "./StorefrontFooter";

interface StorefrontLayoutProps {
  children: React.ReactNode;
}

const StorefrontLayout = ({ children }: StorefrontLayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <StorefrontHeader />
      <main className="flex-1">
        {children}
      </main>
      <StorefrontFooter />
    </div>
  );
};

export default StorefrontLayout;
