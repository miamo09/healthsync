import { ArrowLeft } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";
import Link from "next/link";

const PageHeader = ({
  icon,
  title,
  backLink = "/",
  backLabel = "Back to Home",
}) => {
  return (
    <div className="flex flex-col justify-between gap-5 mb-8">
      <Link href={backLink}>
        <Button variant="outline" size="sm" className="mb-2 border-blue-600/30 text-blue-500 hover:bg-muted/80 hover:text-blue-700 hover:border-blue-700">
          <ArrowLeft className="h-4 w-4 mr-2" />
          {backLabel}
        </Button>
      </Link>

      <div className="flex items-end gap-2">
        {icon && (
          <div className="text-blue-400">
            {React.cloneElement(icon, {
              className: "h-12 md:h-14 w-12 md:w-14",
            })}
          </div>
        )}
        <h1 className="text-4xl md:text-5xl gradient-title">{title}</h1>
      </div>
    </div>
  );
};

export default PageHeader;
