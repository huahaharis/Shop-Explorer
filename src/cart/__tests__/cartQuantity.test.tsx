import { renderHook, act } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CartProvider, useCart } from "../CartContext";
import { vi } from "vitest";

vi.mock("../../api/client", () => ({
  serverCommitCart: vi.fn().mockResolvedValue({ ok: true }),
}));

function wrapper({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>{children}</CartProvider>
    </QueryClientProvider>
  );
}

const sample = {
  id: 10,
  price: 100,
  title: "Shoes",
  description: "",
  images: [],
  category: { id: 1, name: "cat", image: "" },
};

beforeEach(() => {
  localStorage.clear();
});

describe("quantity operations", () => {
  it("increments quantity of existing item", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.add(sample));
    act(() => result.current.inc(sample.id));

    expect(result.current.items[0]!.quantity).toBe(2);
  });

  it("does not decrement below 1", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.add(sample));
    act(() => result.current.dec(sample.id));

    expect(result.current.items[0]!.quantity).toBe(1);
  });

  it("removes an item completely", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.add(sample));
    act(() => result.current.remove(sample.id));

    expect(result.current.items).toHaveLength(0);
  });
});
