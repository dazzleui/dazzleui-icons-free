const {createElement}=require("react");
const {LinearBusinessSitemap}=require("../icons/LinearBusinessSitemap.cjs");
const styles={linear:LinearBusinessSitemap};
function Sitemap({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Sitemap=Sitemap;
