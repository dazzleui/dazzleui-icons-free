import {createElement} from "react";
import {LinearArrowsArrowUpFromBracket} from "../icons/LinearArrowsArrowUpFromBracket.js";
const styles={linear:LinearArrowsArrowUpFromBracket};
function ArrowUpFromBracket({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowUpFromBracket};
