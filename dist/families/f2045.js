import {createElement} from "react";
import {LinearBusinessSitemap} from "../icons/LinearBusinessSitemap.js";
const styles={linear:LinearBusinessSitemap};
function Sitemap({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Sitemap};
