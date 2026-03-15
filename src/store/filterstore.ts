import {create} from 'zustand'

type FilterState = {

textFilter: string;
    employerFilter: string,
    locationFilter: string
    deadlineFilter: string

    setTextFilter: (text: string) => void;
    setEmployerFilter: (employer: string) => void;
    setLocationFilter: (location: string) => void;
    setDeadlineFilter: (deadline: string) => void;

    clearFilters: () => void
}

export const useFilterStore = create<FilterState>((set) => ({

    textFilter: "",
    employerFilter: "",
    locationFilter: "",
    deadlineFilter: "",

    setTextFilter: (text) => set ({textFilter: text}),
    setEmployerFilter: (employer) => set ({employerFilter: employer}),
    setLocationFilter: (location) => set ({locationFilter: location}),
    setDeadlineFilter: (deadline) => set ({deadlineFilter: deadline}),

    clearFilters: () => set ({textFilter: "", employerFilter: "", locationFilter: "", deadlineFilter: ""})


}))

