import {createElement} from "react";
import {LinearArrowsChevronUpDouble} from "../icons/LinearArrowsChevronUpDouble.js";
const styles={linear:LinearArrowsChevronUpDouble};
function ChevronUpDouble({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ChevronUpDouble};
