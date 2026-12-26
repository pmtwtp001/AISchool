/** 在 React 載入前先套用本機字級，避免閃爍且 Netlify 無法寫 store 時仍有效 */
export function FontSizeBootScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var k="jordan-font-size",v=localStorage.getItem(k);if(v==="large"||v==="xlarge")document.documentElement.setAttribute("data-font-size",v);}catch(e){}})();`,
      }}
    />
  );
}