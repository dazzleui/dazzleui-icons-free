import {createElement} from "react";
import {LinearArrowsChevronDownDouble} from "../icons/LinearArrowsChevronDownDouble.js";
const styles={linear:LinearArrowsChevronDownDouble};
function ChevronDownDouble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronDownDouble};
