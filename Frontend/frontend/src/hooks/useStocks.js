import { useQuery } from "@tanstack/react-query";
import api from "../api";

export function useStocks(symbol) {
  return useQuery({
    queryKey: ["stocks", symbol],
    queryFn: async () => {
      if (!symbol) return null;
      const { data } = await api.get(`/stocks/${symbol}`);
      return data;
    },
    enabled: !!symbol, // run only when symbol exists
  });
}
