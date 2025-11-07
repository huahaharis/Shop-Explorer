import { renderHook, act } from "@testing-library/react";
import { CartProvider, useCart } from "../CartContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { vi } from "vitest";

vi.mock("../../api/client", () => ({
  serverCommitCart: vi.fn().mockRejectedValue(new Error("commit failed")),
}));

function wrapper({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>{children}</CartProvider>
    </QueryClientProvider>
  );
}

describe("CartContext rollback behavior", () => {
  it("should rollback cart when server fails", async () => {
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

    await act(async () => {});

    expect(result.current.items).toHaveLength(0);
  });
});
