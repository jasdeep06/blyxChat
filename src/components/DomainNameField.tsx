"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { XCircle } from "lucide-react";
import { useParams } from "next/navigation";
import { useFormContext } from "react-hook-form";
import debounce from "lodash.debounce";

import { isDomainTaken } from "@/features/Domains/Services/domainApi";
import { useEffect } from "react";

export default function DomainNameField({ readOnly }: { readOnly?: boolean }) {
  const { id } = useParams();

  const {
    register,
    formState: { errors },
    watch,
    setError,
    clearErrors,
  } = useFormContext();
  const domainName = watch("name");

  useEffect(() => {
    if (!domainName?.trim() || readOnly) {
      clearErrors("name");
      return;
    }

    const ctrl = new AbortController(); // cancel in‑flight queries
    const run = debounce(async () => {
      console.log("running...");
      const taken = await isDomainTaken(domainName, id as string);
      if (taken)
        setError("name", {
          type: "validate",
          message: "Domain already exists!",
        });
      else clearErrors("name");
    }, 400);

    run();
    return () => {
      ctrl.abort();
      run.cancel();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [domainName, id, readOnly]);

  return (
    <div className="flex flex-col gap-2">
      <Label>
        Domain Name <span className="text-red-500">*</span>
      </Label>

      <Input
        placeholder="EdgeAI"
        readOnly={readOnly}
        disabled={readOnly}
        {...register("name", {
          required: "Domain is required",
        })}
      />

      {errors.name && !readOnly && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <XCircle className="w-4 h-4" /> {errors.name.message as string}
        </p>
      )}
    </div>
  );
}
