// 3 HOOKS: Tipli useSelector / useDispatch (Context'teki useTheme hook'unun karşılığı)
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

// useAppSelector → store'dan veri OKU
export const useAppSelector = useSelector.withTypes<RootState>();

// useAppDispatch → store'daki veriyi DEĞİŞTİR
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
