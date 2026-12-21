import {createElement} from "react";
import {LinearArrowsArrowDownBigSmall} from "../icons/LinearArrowsArrowDownBigSmall.js";
const styles={linear:LinearArrowsArrowDownBigSmall};
function ArrowDownBigSmall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowDownBigSmall};
