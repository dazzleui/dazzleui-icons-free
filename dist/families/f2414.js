import {createElement} from "react";
import {LinearEcommerceBookmark} from "../icons/LinearEcommerceBookmark.js";
const styles={linear:LinearEcommerceBookmark};
function Bookmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Bookmark};
