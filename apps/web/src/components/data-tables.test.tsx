import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { AlertTable } from "./data-tables";
import type { Alert } from "@/lib/types";

const alert: Alert = {
  id: "ALT-TEST",
  rule_id: "TEST-001",
  rule_name: "Synthetic test rule",
  severity: "medium",
  title: "Synthetic detection",
  description: "Test fixture",
  timestamp: "2026-09-15T14:00:00Z",
  user_id: "USR-TEST",
  event_ids: [],
};

it("makes a compact alerts table keyboard reachable even without focusable rows", async () => {
  render(<AlertTable items={[alert]} compact />);
  const region = screen.getByRole("region", { name: "Detection signals" });
  expect(region).toHaveAttribute("tabindex", "0");
  expect(within(region).getByRole("table")).toBeVisible();
  await userEvent.tab();
  expect(region).toHaveFocus();
});
