/**
 * Redux Hooks
 *
 * Custom hooks for accessing Redux store.
 * Provides type-safe way to work with Redux.
 * Follows React best practices for hooks usage.
 *
 * @module hooks/useRedux.ts
 */

import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import { RootState } from '../store/rootReducer';

/**
 * Type-safe useSelector hook
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

/**
 * Type-safe useDispatch hook
 */
export const useAppDispatch = () => useDispatch<any>();

