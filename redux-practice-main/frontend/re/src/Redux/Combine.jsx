import { combineReducers } from 'redux';
import productReducer from './Reducers';

const root = combineReducers({
  products: productReducer,
});

export default root;