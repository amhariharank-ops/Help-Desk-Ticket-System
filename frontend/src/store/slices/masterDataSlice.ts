import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Department, Category, Priority, Employee, User } from '../../types';

interface MasterDataState {
  departments: Department[];
  categories: Category[];
  priorities: Priority[];
  employees: Employee[];
  supportEngineers: User[];
  isLoading: boolean;
  error: string | null;
}

const initialState: MasterDataState = {
  departments: [],
  categories: [],
  priorities: [],
  employees: [],
  supportEngineers: [],
  isLoading: false,
  error: null,
};

const masterDataSlice = createSlice({
  name: 'masterData',
  initialState,
  reducers: {
    fetchMasterDataRequest: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchCategoriesByDepartmentRequest: (state, _action: PayloadAction<string>) => {
      state.isLoading = true;
    },
    fetchMasterDataSuccess: (
      state,
      action: PayloadAction<{
        departments: Department[];
        categories: Category[];
        priorities: Priority[];
        supportEngineers: User[];
      }>,
    ) => {
      state.isLoading = false;
      state.departments = action.payload.departments;
      state.categories = action.payload.categories;
      state.priorities = action.payload.priorities;
      state.supportEngineers = action.payload.supportEngineers;
    },
    setEmployees: (state, action: PayloadAction<Employee[]>) => {
      state.employees = action.payload;
    },
    setCategories: (state, action: PayloadAction<Category[]>) => {
      state.categories = action.payload;
      state.isLoading = false;
    },
    masterDataFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchMasterDataRequest,
  fetchCategoriesByDepartmentRequest,
  fetchMasterDataSuccess,
  setEmployees,
  setCategories,
  masterDataFailure,
} = masterDataSlice.actions;

export default masterDataSlice.reducer;
