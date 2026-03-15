import {create} from 'zustand'

type FilterState = {
    textFilter: string,
    employerFilter: string,
    locationFilter: string

    setTextFilter: (text: string) => void;
    setEmployerFilter: (employer: string) => void;
    setLocationFilter: (location: string) => void;

    clearFilters: () => void
}

export const useFilterStore = create<FilterState>((set) => ({

    textFilter: "",
    employerFilter: "",
    locationFilter: "",

    setTextFilter: (text) => set ({textFilter: text}),
    setEmployerFilter: (employer) => set ({employerFilter: employer}),
    setLocationFilter: (location) => set ({locationFilter: location}),

    clearFilters: () => set ({textFilter: "", employerFilter: "", locationFilter: ""})


}))

