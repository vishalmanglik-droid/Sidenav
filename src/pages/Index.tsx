import { useState } from "react";
import SidebarNavigation from "@/components/SidebarNavigation";
import MainContent from "@/components/MainContent";
import { Helmet } from "react-helmet-async";

const Index = () => {
  const [selectedPath, setSelectedPath] = useState<string[]>(["Home"]);

  return (
    <>
      <Helmet>
        <title>helo.ai Ecosystem Nav Playground</title>
        <meta
          name="description"
          content="High-fidelity prototype of the helo.ai ecosystem side navigation with search, expandable tree, and route preview."
        />
      </Helmet>
      <div className="flex min-h-screen w-full">
        <SidebarNavigation onPathChange={setSelectedPath} />
        <MainContent selectedPath={selectedPath} />
      </div>
    </>
  );
};

export default Index;
