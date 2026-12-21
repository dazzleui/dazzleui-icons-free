import {createElement} from "react";
import {LinearArrowsChevronRightDouble} from "../icons/LinearArrowsChevronRightDouble.js";
const styles={linear:LinearArrowsChevronRightDouble};
function ChevronRightDouble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronRightDouble};
