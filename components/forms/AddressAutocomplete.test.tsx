import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddressAutocomplete } from "./AddressAutocomplete";

describe("AddressAutocomplete", () => {
  it("falls back to a labeled address input when no Maps key is configured", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <AddressAutocomplete
        id="property-address"
        name="address"
        label="Property address"
        value=""
        onChange={onChange}
        required
      />,
    );

    const input = screen.getByLabelText(/property address/i);
    expect(input).toBeRequired();
    await user.type(input, "123 Anthem Club Dr");
    expect(onChange).toHaveBeenCalled();
  });
});
