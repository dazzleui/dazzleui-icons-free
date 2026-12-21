import {createElement} from "react";
import {LinearArrowsArrowRightToBracket} from "../icons/LinearArrowsArrowRightToBracket.js";
const styles={linear:LinearArrowsArrowRightToBracket};
function ArrowRightToBracket({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowRightToBracket};
