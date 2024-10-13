export interface ModalOptions {
  size?: {
    minWidth?: string;
    width?: string;
    maxWidth?: string;
    minHeight?: string;
    height?: string;
    maxHeight?: string;
  };
  bodySize?: {
    minHeight?: string;
  };
  smallMode?: boolean;
  middleMode?: boolean;
  shortMode?: boolean;
  tallMode?: boolean;
  noCloseOnBackgroundClick?: boolean;
}
