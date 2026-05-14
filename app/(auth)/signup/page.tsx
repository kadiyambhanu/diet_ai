"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { ActivityLevel, FitnessGoal, FoodPreference, Gender } from "@/lib/types";

const steps = ["Basic Info", "Body Metrics", "Goals & Activity", "Food Preferences"];

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<Gender>("male");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [heightCm, setHeightCm] = useState(170);
  const [weight, setWeight] = useState("74");
  const [goalWeight, setGoalWeight] = useState("68");

  const [goal, setGoal] = useState<FitnessGoal>("lose_weight");
  const [activity, setActivity] = useState<ActivityLevel>("moderate");

  const [foodPref, setFoodPref] = useState<FoodPreference>("vegetarian");
  const [conditions, setConditions] = useState<string[]>([]);
  const [allergies, setAllergies] = useState("");

  const bmi = useMemo(() => {
    const w = parseFloat(weight);
    const h = heightCm / 100;
    if (!w || !h) return null;
    const v = w / (h * h);
    return Math.round(v * 10) / 10;
  }, [weight, heightCm]);

  const progress = ((step + 1) / steps.length) * 100;

  function toggleCondition(c: string) {
    setConditions((prev) => {
      if (c === "None") return ["None"];
      const withoutNone = prev.filter((x) => x !== "None");
      if (withoutNone.includes(c)) return withoutNone.filter((x) => x !== c);
      return [...withoutNone, c];
    });
  }

  function next() {
    if (step < steps.length - 1) setStep((s) => s + 1);
    else router.push("/dashboard");
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-10">
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between gap-2">
          {steps.map((label, i) => (
            <div key={label} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                  i <= step
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {i + 1}
              </div>
              <span className="hidden text-center text-[10px] font-medium text-muted-foreground sm:block">
                {label}
              </span>
            </div>
          ))}
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="flex-1 rounded-2xl border border-gray-100 bg-card p-6 dark:border-border sm:p-8">
        {step === 0 && (
          <div className="space-y-5">
            <h1 className="text-xl font-bold">Basic Info</h1>
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                min={12}
                max={100}
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Gender</Label>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["male", "Male"],
                    ["female", "Female"],
                    ["other", "Other"],
                  ] as const
                ).map(([v, label]) => (
                  <Button
                    key={v}
                    type="button"
                    variant={gender === v ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setGender(v)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="su-email">Email</Label>
              <Input
                id="su-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="su-password">Password</Label>
              <Input
                id="su-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <h1 className="text-xl font-bold">Body Metrics</h1>
            <div className="space-y-2">
              <Label>Height (cm): {heightCm}</Label>
              <input
                type="range"
                min={140}
                max={210}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cw">Current weight (kg)</Label>
              <Input
                id="cw"
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gw">Goal weight (kg)</Label>
              <Input
                id="gw"
                type="number"
                value={goalWeight}
                onChange={(e) => setGoalWeight(e.target.value)}
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-100 bg-muted px-4 py-2 text-sm dark:border-border">
              <span className="text-muted-foreground">BMI</span>
              <span className="font-bold tabular-nums">{bmi ?? "—"}</span>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-xl font-bold">Your goal</h1>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    ["lose_weight", "🔥", "Lose Weight"],
                    ["build_muscle", "💪", "Build Muscle"],
                    ["maintain_weight", "⚖️", "Maintain Weight"],
                  ] as const
                ).map(([id, icon, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setGoal(id)}
                    className={cn(
                      "rounded-2xl border border-gray-100 bg-card p-4 text-left transition-colors hover:border-primary/40 dark:border-border",
                      goal === id && "border-primary ring-2 ring-primary/20",
                    )}
                  >
                    <div className="text-2xl">{icon}</div>
                    <p className="mt-2 font-semibold">{label}</p>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-lg font-bold">Activity level</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {(
                  [
                    ["sedentary", "🛋️", "Sedentary"],
                    ["moderate", "🚶", "Moderate"],
                    ["active", "🏃", "Active"],
                  ] as const
                ).map(([id, icon, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActivity(id)}
                    className={cn(
                      "rounded-2xl border border-gray-100 bg-card p-4 text-left transition-colors hover:border-primary/40 dark:border-border",
                      activity === id && "border-primary ring-2 ring-primary/20",
                    )}
                  >
                    <div className="text-2xl">{icon}</div>
                    <p className="mt-2 font-semibold">{label}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h1 className="text-xl font-bold">Food preferences</h1>
            <div className="space-y-2">
              <Label>Diet</Label>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["vegetarian", "Vegetarian"],
                    ["non_vegetarian", "Non-Vegetarian"],
                    ["both", "Both"],
                  ] as const
                ).map(([v, label]) => (
                  <Button
                    key={v}
                    type="button"
                    variant={foodPref === v ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => setFoodPref(v)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Health conditions</Label>
              <div className="flex flex-wrap gap-2">
                {["Diabetes", "PCOS", "Thyroid", "High BP", "None"].map((c) => (
                  <Button
                    key={c}
                    type="button"
                    size="sm"
                    variant={conditions.includes(c) ? "default" : "outline"}
                    className="rounded-full"
                    onClick={() => toggleCondition(c)}
                  >
                    {c}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="allergies">Allergies (optional)</Label>
              <Input
                id="allergies"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                placeholder="e.g., peanuts, shellfish"
              />
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-between gap-3">
          <Button type="button" variant="outline" onClick={back} disabled={step === 0}>
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button type="button" onClick={next}>
              Continue
            </Button>
          ) : (
            <Button type="button" onClick={next}>
              Get Started →
            </Button>
          )}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
