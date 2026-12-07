type AssetProps = Omit<React.DetailedHTMLProps<React.ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>, 'src'> & {
    src: string;
    ratio?: number;
};
export declare function Asset(props: AssetProps): import("@emotion/react/jsx-runtime").JSX.Element;
export {};
