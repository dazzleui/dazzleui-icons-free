import {createElement} from "react";
import {LinearArrowsArrowUpBigSmall} from "../icons/LinearArrowsArrowUpBigSmall.js";
const styles={linear:LinearArrowsArrowUpBigSmall};
function ArrowUpBigSmall({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowUpBigSmall};
