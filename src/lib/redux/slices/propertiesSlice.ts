import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Property } from '@/lib/types';
import { properties as initialProperties } from '@/lib/data';

interface PropertiesState {
  properties: Property[];
}

const initialState: PropertiesState = {
  properties: initialProperties,
};

const propertiesSlice = createSlice({
  name: 'properties',
  initialState,
  reducers: {
    addProperty: (state, action: PayloadAction<Property>) => {
      state.properties.push(action.payload);
    },
    // You can add more reducers here for updating, deleting, etc.
  },
});

export const { addProperty } = propertiesSlice.actions;
export default propertiesSlice.reducer;
