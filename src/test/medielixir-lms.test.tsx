import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "../medielixir/App.jsx";

describe("Medielixir LMS end-to-end UI flows", () => {
  it("renders Academic Login showcase with role switch and Forgot Password flow", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /welcome to medielixir/i })).toBeInTheDocument();
    expect(screen.getByText(/featured clinical sessions/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /doctor login/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    fireEvent.click(screen.getByRole("button", { name: /forgot password/i }));
    expect(screen.getByRole("heading", { name: /reset password/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /send reset link/i }));
    expect(screen.getByText(/simulated reset instructions prepared/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /return to login/i }));
    expect(screen.getByRole("heading", { name: /welcome to medielixir/i })).toBeInTheDocument();
  }, 20000);

  it("renders Admin Reports & Analytics and Settings modules", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /admin login/i }));
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "Admin@123" } });
    fireEvent.click(screen.getByRole("button", { name: /sign in as administrator/i }));

    expect(screen.getByText(/academic operations console/i)).toBeInTheDocument();

    const nav = screen.getByRole("navigation", { name: /admin panel navigation/i });
    fireEvent.click(within(nav).getByRole("button", { name: /reports & analytics/i }));
    expect(screen.getByText(/session participation & attendance/i)).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole("button", { name: /^settings$/i }));
    expect(screen.getByDisplayValue("Medielixir")).toBeInTheDocument();
  }, 30000);

  it("propagates Admin Website / Content edits to Login and Doctor Academy", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /admin login/i }));
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "Admin@123" } });
    fireEvent.click(screen.getByRole("button", { name: /sign in as administrator/i }));

    const nav = screen.getByRole("navigation", { name: /admin panel navigation/i });
    fireEvent.click(within(nav).getByRole("button", { name: /website \/ content/i }));

    const headingInput = screen.getByLabelText(/homepage heading/i);
    fireEvent.change(headingInput, { target: { value: "Updated Clinical Academy Heading" } });
    fireEvent.click(screen.getByRole("button", { name: /publish changes/i }));

    fireEvent.click(within(nav).getByRole("button", { name: /^logout$/i }));
    fireEvent.click(screen.getByRole("button", { name: /^log out$/i }));

    expect(screen.getByText("Updated Clinical Academy Heading")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /doctor login/i }));
    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "Doctor@123" } });
    fireEvent.click(screen.getByRole("button", { name: /sign in as doctor/i }));

    expect(screen.getByText("Updated Clinical Academy Heading")).toBeInTheDocument();
  }, 30000);

  it("supports course discovery, registration, and classroom schedule in Doctor Academy", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "Doctor@123" } });
    fireEvent.click(screen.getByRole("button", { name: /sign in as doctor/i }));

    expect(screen.getByText(/welcome back, dr\. ananya sharma/i)).toBeInTheDocument();
    expect(screen.getByText(/browse by medical specialty/i)).toBeInTheDocument();

    const nav = screen.getByRole("navigation", { name: /medical academy navigation/i });

    fireEvent.click(within(nav).getByRole("button", { name: /explore sessions/i }));
    const diabetesCard = screen
      .getByText(/type 2 diabetes: choosing therapy beyond metformin/i)
      .closest("article");
    expect(diabetesCard).not.toBeNull();
    fireEvent.click(within(diabetesCard!).getByRole("button", { name: /register now/i }));
    expect(screen.getByRole("dialog", { name: /registration confirmation/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /go to my registrations/i }));

    const main = screen.getByRole("main");
    expect(
      within(main).getByText(/type 2 diabetes: choosing therapy beyond metformin/i),
    ).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole("button", { name: /live classes/i }));
    expect(
      within(main).getAllByRole("button", { name: /join google meet/i }).length,
    ).toBeGreaterThan(0);
  }, 30000);

  it("supports LessonPlayer theatre, clinical guides, notifications, and CME profile", () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/^password$/i), { target: { value: "Doctor@123" } });
    fireEvent.click(screen.getByRole("button", { name: /sign in as doctor/i }));

    const nav = screen.getByRole("navigation", { name: /medical academy navigation/i });
    const main = screen.getByRole("main");

    fireEvent.click(within(nav).getByRole("button", { name: /recorded sessions/i }));
    const watchButtons = within(main).getAllByRole("button", { name: /watch now/i });
    fireEvent.click(watchButtons[0]!);
    expect(screen.getByRole("button", { name: /back to recorded library/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: /study notes/i }));
    fireEvent.change(screen.getByLabelText(/personal clinical notes/i), {
      target: { value: "Review first-hour fluid bolus guideline." },
    });
    fireEvent.click(screen.getByRole("button", { name: /save notes/i }));
    expect(
      screen.getByDisplayValue(/review first-hour fluid bolus guideline/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /back to recorded library/i }));
    fireEvent.click(within(nav).getByRole("button", { name: /learning materials/i }));
    expect(within(main).getByText(/acs management pathway 2026/i)).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole("button", { name: /notifications/i }));
    fireEvent.click(within(main).getByRole("button", { name: /mark all as read/i }));

    fireEvent.click(within(nav).getByRole("button", { name: /my profile/i }));
    expect(screen.getByText(/learning by medical specialty/i)).toBeInTheDocument();
  }, 30000);
});
