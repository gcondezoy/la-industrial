// <img> que ofrece versiones más livianas (480 y 800 px) para el celular.
// Las genera scripts/prerender.mjs al compilar; en desarrollo se usa la original.
const Img = ({ src, sizes = '100vw', ...props }) => {
  const url = encodeURI(src);
  const srcSet = import.meta.env.PROD
    ? `/s/480${url} 480w, /s/800${url} 800w, ${url} 1200w`
    : undefined;
  return <img src={url} srcSet={srcSet} sizes={srcSet && sizes} {...props} />;
};

export default Img;
