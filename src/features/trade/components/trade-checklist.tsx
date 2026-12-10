"use client";

import { useState } from "react";
import {
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import CloseIcon from "@mui/icons-material/Close";

import {
  CHECK_MAX_LENGTH,
  MAX_TRADE_CHECKS,
  normalizeText,
  sameText,
} from "@/lib/checklist";
import type { TradeCheck } from "../types";

type Props = {
  value: TradeCheck[];
  onChange?: (next: TradeCheck[]) => void;
  readOnly?: boolean;
};

export default function TradeChecklist({
  value,
  onChange,
  readOnly = false,
}: Props) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const done = value.filter((c) => c.checked).length;

  const toggle = (index: number) =>
    onChange?.(
      value.map((c, i) => (i === index ? { ...c, checked: !c.checked } : c)),
    );

  const add = () => {
    const text = normalizeText(draft);
    if (!text) return;
    if (text.length > CHECK_MAX_LENGTH) {
      setError(`حداکثر ${CHECK_MAX_LENGTH} کاراکتر`);
      return;
    }
    if (value.length >= MAX_TRADE_CHECKS) {
      setError(`حداکثر ${MAX_TRADE_CHECKS} مورد برای هر معامله`);
      return;
    }
    if (value.some((c) => sameText(c.text, text))) {
      setError("این مورد قبلاً اضافه شده");
      return;
    }
    onChange?.([...value, { text, checked: false, custom: true }]);
    setDraft("");
    setError(null);
  };

  return (
    <Stack sx={{ gap: 1 }}>
      {value.length > 0 && (
        <Typography variant="caption" color="text.secondary">
          {done} از {value.length} مورد انجام شده
        </Typography>
      )}

      {value.map((c, i) =>
        readOnly ? (
          <Stack
            key={`${i}-${c.text}`}
            direction="row"
            sx={{ gap: 1, alignItems: "center" }}
          >
            {c.checked ? (
              <CheckCircleOutlineIcon
                fontSize="small"
                color="success"
                aria-label="انجام شده"
              />
            ) : (
              <RadioButtonUncheckedIcon
                fontSize="small"
                color="disabled"
                aria-label="انجام نشده"
              />
            )}
            <Typography
              variant="body2"
              color={c.checked ? "text.primary" : "text.secondary"}
              sx={{ overflowWrap: "anywhere" }}
            >
              {c.text}
              {c.custom && (
                <Typography
                  component="span"
                  variant="caption"
                  color="text.disabled"
                >
                  {" "}
                  (فقط این معامله)
                </Typography>
              )}
            </Typography>
          </Stack>
        ) : (
          <Stack
            key={`${i}-${c.text}`}
            direction="row"
            sx={{ alignItems: "center", justifyContent: "space-between" }}
          >
            <FormControlLabel
              control={
                <Checkbox checked={c.checked} onChange={() => toggle(i)} />
              }
              label={c.text}
              sx={{ m: 0, overflowWrap: "anywhere" }}
            />
            {c.custom && (
              <IconButton
                type="button"
                size="small"
                aria-label={`حذف «${c.text}»`}
                onClick={() => onChange?.(value.filter((_, j) => j !== i))}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            )}
          </Stack>
        ),
      )}

      {!readOnly && (
        <Stack direction="row" sx={{ gap: 1, alignItems: "flex-start", mt: 1 }}>
          <TextField
            size="small"
            fullWidth
            label="مورد اضافه فقط برای این معامله"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            error={Boolean(error)}
            helperText={error ?? undefined}
            // Enter must add the item, not submit the trade form.
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add();
              }
            }}
          />
          <Button
            type="button"
            variant="outlined"
            onClick={add}
            sx={{ flexShrink: 0, height: 40 }}
          >
            افزودن
          </Button>
        </Stack>
      )}
    </Stack>
  );
}
