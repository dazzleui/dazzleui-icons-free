import {createElement} from "react";
import {LinearArrowsChevronRightDot} from "../icons/LinearArrowsChevronRightDot.js";
const styles={linear:LinearArrowsChevronRightDot};
function ChevronRightDot({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronRightDot};
