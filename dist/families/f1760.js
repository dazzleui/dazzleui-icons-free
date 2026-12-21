import {createElement} from "react";
import {LinearArrowsArrowDownSmallBig} from "../icons/LinearArrowsArrowDownSmallBig.js";
const styles={linear:LinearArrowsArrowDownSmallBig};
function ArrowDownSmallBig({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowDownSmallBig};
