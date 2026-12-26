/** 在 React 载入前先套用本机字级，避免闪烁且 Netlify 无法写 store 时仍有效 */
export function FontSizeBootScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var k="jordan-font-size",v=localStorage.getItem(k);if(v==="large"||v==="xlarge")document.documentElement.setAttribute("data-font-size",v);}catch(e){}})();`,
      }}
    />
  );
}