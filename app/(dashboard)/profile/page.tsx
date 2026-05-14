import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { mockUser } from "@/lib/mock-data";

export default function ProfilePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-muted-foreground">Name</span>
            <span className="font-medium">{mockUser.name}</span>
          </div>
          <Separator />
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-muted-foreground">Email</span>
            <span className="font-medium">{mockUser.email}</span>
          </div>
          <Separator />
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-muted-foreground">Goal</span>
            <span className="font-medium capitalize">{mockUser.goal.replace(/_/g, " ")}</span>
          </div>
          <Separator />
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-muted-foreground">Daily target</span>
            <span className="font-medium">{mockUser.dailyCalorieTarget} kcal</span>
          </div>
          <Separator />
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-muted-foreground">Diet</span>
            <span className="font-medium capitalize">
              {mockUser.foodPreference.replace(/_/g, " ")}
            </span>
          </div>
          {mockUser.allergies && (
            <>
              <Separator />
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-muted-foreground">Allergies</span>
                <span className="font-medium">{mockUser.allergies}</span>
              </div>
            </>
          )}
        </CardContent>
      </Card>
      <Button variant="outline" asChild>
        <Link href="/login">Switch account</Link>
      </Button>
    </div>
  );
}
