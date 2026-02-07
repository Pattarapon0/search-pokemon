import "@testing-library/jest-dom";
import type { ComponentPropsWithoutRef } from "react";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (input: ComponentPropsWithoutRef<"img"> & { fill?: boolean }) => {
    // Next.js-only prop, not valid on regular img
    const { fill, ...props } = input;
    void fill;
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} alt={props.alt ?? ""} />;
  },
}));
