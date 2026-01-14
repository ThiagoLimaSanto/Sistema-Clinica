import { io } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

export function useConsultasRealtime(element) {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = io("http://localhost:3000");

    socket.on("consulta-atualizada", () => {
      queryClient.invalidateQueries([element]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);
}
