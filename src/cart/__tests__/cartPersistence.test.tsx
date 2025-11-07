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
  id: 5,
  price: 500,
  title: "TV",
  description: "",
  images: [],
  category: { id: 1, name: "electronics", image: "" },
};

describe("cart persistence via localStorage", () => {
  it("persists cart data to localStorage", () => {
    localStorage.clear();

    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => result.current.add(sample));

    const stored = JSON.parse(localStorage.getItem("shop-explorer-cart-v1")!);

    expect(stored.items).toHaveLength(1);
    expect(stored.items[0].product.id).toBe(sample.id);
  });
});
