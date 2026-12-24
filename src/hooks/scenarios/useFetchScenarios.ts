import { getAllScenarios } from "@/api/scenariosApi"
import { useQuery } from "@tanstack/react-query"

export const useFetchScenarios = () => {
    return useQuery({
        queryKey: ["scenarios"],
        queryFn: getAllScenarios,
        staleTime: 60_000,
    })
}