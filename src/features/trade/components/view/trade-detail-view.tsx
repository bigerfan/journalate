"use client";

import { Container, Stack, Typography } from "@mui/material";
import type { Currency } from "@/features/settings/schema";
import type { Close, Trade, TradeCheck } from "../../types";
import CloseTable from "../close-table";
import TradeFacts from "../trade-detail-facts";
import TradeChecklist from "../trade-checklist";

type Props = {
  trade: Trade;
  closes: Close[];
  checks: TradeCheck[];
  currency: Currency;
};

export default function TradeView({ trade, closes, checks, currency }: Props) {
  return (
    <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
      <Stack spacing={3}>
        <TradeFacts trade={trade} closes={closes} currency={currency} />
        {checks.length > 0 && (
          <>
            <Typography variant="h6" sx={{ fontWeight: 700, mt: 4, mb: 1.5 }}>
              چک‌لیست
            </Typography>
            <TradeChecklist value={checks} readOnly />
          </>
        )}
        <CloseTable trade={trade} closes={closes} currency={currency} />
      </Stack>
    </Container>
  );
}
