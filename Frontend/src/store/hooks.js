import { useDispatch, useSelector } from "react-redux";

// Хук для отправки действий в Redux
export const useAppDispatch = () => useDispatch();

// Хук для получения данных из Redux Store
export const useAppSelector = useSelector;