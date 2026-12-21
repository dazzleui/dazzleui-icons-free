import {createElement} from "react";
import {LinearArrowsChevronLeftDouble} from "../icons/LinearArrowsChevronLeftDouble.js";
const styles={linear:LinearArrowsChevronLeftDouble};
function ChevronLeftDouble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronLeftDouble};
