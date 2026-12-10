"use client";

import { useState } from "react";
import {
  Box,
  Button,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import {
  CHECK_MAX_LENGTH,
  MAX_TEMPLATE_ITEMS,
  normalizeText,
  sameText,
} from "@/lib/checklist";

type Props = {
  value: string[];
  onChange: (next: string[]) => void;
};

// Controlled: wire it with react-hook-form's <Controller> in the onboarding form.
export default function ChecklistTemplateEditor({ value, onChange }: Props) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  const add = () => {
    const text = normalizeText(draft);
    if (!text) return;
    if (text.length > CHECK_MAX_LENGTH) {
      setError(`حداکثر ${CHECK_MAX_LENGTH} کاراکتر`);
      return;
    }
    if (value.length >= MAX_TEMPLATE_ITEMS) {
      setError(`حداکثر ${MAX_TEMPLATE_ITEMS} مورد می‌تونی داشته باشی`);
      return;
    }
    if (value.some((v) => sameText(v, text))) {
      setError("این مورد قبلاً اضافه شده");
      return;
    }
    onChange([...value, text]);
    setDraft("");
    setError(null);
  };

  return (
    <Box>
      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
        چک‌لیست معامله
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
        این موارد به هر معامله جدید اضافه می‌شن. برای هر معامله می‌تونی موارد
        دیگه‌ای هم اضافه کنی.
      </Typography>

      <Stack sx={{ gap: 0.5, mb: 1.5 }}>
        {value.map((item) => (
          <Stack
            key={item}
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              px: 1.5,
              py: 0.5,
              border: 1,
              borderColor: "divider",
              borderRadius: 2,
            }}
          >
            <Typography variant="body2" sx={{ overflowWrap: "anywhere" }}>
              {item}
            </Typography>
            <IconButton
              type="button"
              size="small"
              aria-label={`حذف «${item}»`}
              onClick={() => onChange(value.filter((v) => v !== item))}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Stack>
        ))}
      </Stack>

      <Stack direction="row" sx={{ gap: 1, alignItems: "flex-start" }}>
        <TextField
          size="small"
          fullWidth
          label="مورد جدید"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          error={Boolean(error)}
          helperText={error ?? undefined}
          // Enter must add the item, not submit the surrounding form.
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
    </Box>
  );
}
