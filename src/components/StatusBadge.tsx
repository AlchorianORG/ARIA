import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { VerificationStatus } from "@/app/dashboard/projects/types";

export function StatusBadge({ status }: { status: VerificationStatus }) {
  switch (status) {
    case "verified":
      return (
        <Badge className="bg-[#22c55e]/10 text-[#22c55e] gap-1">
          <CheckCircle2 className="w-3 h-3" />
          Verified
        </Badge>
      );
    case "submitted":
      return (
        <Badge className="bg-[#f59e0b]/10 text-[#f59e0b] gap-1">
          <Clock className="w-3 h-3" />
          Under Review
        </Badge>
      );
    case "generating":
      return (
        <Badge className="bg-[#3b82f6]/10 text-[#3b82f6] gap-1">
          <AlertCircle className="w-3 h-3" />
          In Progress
        </Badge>
      );
    default:
      return (
        <Badge variant="outline" className="text-[#a1a1a1]">
          Not Verified
        </Badge>
      );
  }
}
