import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StatCard from "./StatCard";

describe("StatCard", () => {
  it("shows the title and the count", () => {
    render(<StatCard title="Pending Tasks" count={5} color="#b45309" />);

    expect(screen.getByText("Pending Tasks")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
  });
});
