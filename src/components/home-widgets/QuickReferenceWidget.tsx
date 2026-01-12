import { Code2, BookOpen, FileText, Shield, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const referenceDocuments = [
  { name: "SMS API", category: "API", icon: Code2, link: "#" },
  { name: "WhatsApp API", category: "API", icon: Code2, link: "#" },
  { name: "RCS API", category: "API", icon: Code2, link: "#" },
  { name: "Broadcast Setup", category: "Guide", icon: BookOpen, link: "#" },
  { name: "Clarity Segments", category: "Guide", icon: BookOpen, link: "#" },
  { name: "Help Center", category: "Support", icon: Shield, link: "#" },
];

export const QuickReferenceWidget = () => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-info/15 flex items-center justify-center">
            <BookOpen className="w-3.5 h-3.5 text-info-foreground" />
          </div>
          <CardTitle className="text-sm font-semibold">Quick Reference</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-1">
          {referenceDocuments.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              className="flex items-center gap-2 py-2 px-2 rounded-lg hover:bg-muted/50 transition-colors group"
            >
              <item.icon className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-foreground truncate flex-1">{item.name}</span>
              <ExternalLink className="w-2.5 h-2.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
