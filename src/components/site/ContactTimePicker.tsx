import { CalendarIcon, X } from "lucide-react";
import { useState } from "react";
import { arSA, enUS } from "react-day-picker/locale";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CONTACT_TIME_SLOTS, formatContactTime, parseContactTime } from "@/lib/contact-time";
import { cn } from "@/lib/utils";

import { useT } from "./useT";

function timeLabel(slot: string, lang: "ar" | "en") {
  const [h, m] = slot.split(":").map(Number) as [number, number];
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = lang === "ar" ? (h < 12 ? "ص" : "م") : h < 12 ? "AM" : "PM";
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function ContactTimePicker({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const { lang, t } = useT();
  const { date, time } = parseContactTime(value);
  const [open, setOpen] = useState(false);

  const update = (d: Date | undefined, tm: string) => onChange(formatContactTime(d, tm));

  const dateText = date
    ? new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(date)
    : t("اختر اليوم", "Pick a day");

  return (
    <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,12rem)_auto]">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            type="button"
            variant="outline"
            className={cn("min-w-0 justify-start gap-2 text-start font-normal", !date && "text-muted-foreground")}
          >
            <CalendarIcon className="size-4 shrink-0" />
            <span className="truncate">{dateText}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(d) => {
              update(d, time);
              if (d) setOpen(false);
            }}
            disabled={{ before: new Date() }}
            locale={lang === "ar" ? arSA : enUS}
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="pointer-events-auto p-3"
          />
        </PopoverContent>
      </Popover>
      <Select dir={lang === "ar" ? "rtl" : "ltr"} value={time} onValueChange={(v) => update(date, v)}>
        <SelectTrigger aria-label={t("الوقت", "Time")}>
          <SelectValue placeholder={t("اختر الوقت", "Pick a time")} />
        </SelectTrigger>
        <SelectContent className="max-h-64">
          {CONTACT_TIME_SLOTS.map((slot) => (
            <SelectItem key={slot} value={slot}>
              {timeLabel(slot, lang)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {(date || time) && (
        <Button type="button" variant="ghost" size="icon" onClick={() => update(undefined, "")} aria-label={t("مسح", "Clear")}>
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}
