import { renderHook, act } from "@testing-library/react";
import { CartProvider, useCart } from "../CartContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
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

describe("CartContext optimistic update", () => {
  it("should optimistically add to cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.add({
        id: 1,
        price: 100,
        title: "Product",
        description: "",
        images: [],
        category: { id: 1, name: "cat", image: "" },
      });
    });

    expect(result.current.items).toHaveLength(1);
    expect(result.current.items[0]!.quantity).toBe(1);
  });
});
