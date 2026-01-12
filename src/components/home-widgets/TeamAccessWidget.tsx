import { Users, UserPlus, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const teamData = {
  totalUsers: 12,
  activeNow: 4,
  pendingInvites: 2,
  roles: [
    { name: "Owners", count: 2 },
    { name: "Admins", count: 3 },
    { name: "Users", count: 7 },
  ],
};

export const TeamAccessWidget = () => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-info/20 flex items-center justify-center">
              <Users className="w-3.5 h-3.5 text-info-foreground" />
            </div>
            <CardTitle className="text-sm font-semibold">Team & Access</CardTitle>
          </div>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs gap-1">
            <UserPlus className="w-3 h-3" />
            Invite
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-lg font-semibold text-foreground">{teamData.totalUsers}</p>
              <p className="text-[10px] text-muted-foreground">total users</p>
            </div>
            <div>
              <p className="text-lg font-semibold text-success-foreground">{teamData.activeNow}</p>
              <p className="text-[10px] text-muted-foreground">online now</p>
            </div>
          </div>
          {teamData.pendingInvites > 0 && (
            <Badge variant="outline" className="text-[10px] bg-warning/10 text-warning-foreground border-warning/20">
              {teamData.pendingInvites} pending
            </Badge>
          )}
        </div>

        <div className="flex gap-2">
          {teamData.roles.map((role, idx) => (
            <div key={idx} className="flex-1 p-2 bg-muted/30 rounded-lg text-center">
              <div className="flex items-center justify-center gap-1 mb-0.5">
                <Shield className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">{role.name}</span>
              </div>
              <p className="text-sm font-semibold text-foreground">{role.count}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
