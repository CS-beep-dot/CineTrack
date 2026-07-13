import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import StarRating from "../StarRating.jsx";

describe("StarRating", () => {
  it("renders 5 star buttons", () => {
    render(<StarRating value={0} onChange={() => {}} />);
    expect(screen.getAllByRole("button")).toHaveLength(5);
  });

  it("calls onChange with the selected star value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<StarRating value={0} onChange={onChange} />);

    await user.click(screen.getByLabelText("3 stars"));

    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("does not respond to clicks when readOnly", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<StarRating value={4} onChange={onChange} readOnly />);

    await user.click(screen.getByLabelText("2 stars"));

    expect(onChange).not.toHaveBeenCalled();
  });
});
