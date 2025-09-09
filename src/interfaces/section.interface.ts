
import type { ReactNode, CSSProperties } from "react";

export default interface ISection {
  id?: string;
  children?: ReactNode;
  sectionStyle?: CSSProperties;
}