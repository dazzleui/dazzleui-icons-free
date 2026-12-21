import {createElement} from "react";
import {LinearArrowsArrowUpShortWide} from "../icons/LinearArrowsArrowUpShortWide.js";
const styles={linear:LinearArrowsArrowUpShortWide};
function ArrowUpShortWide({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowUpShortWide};
