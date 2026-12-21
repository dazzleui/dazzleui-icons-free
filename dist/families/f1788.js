import {createElement} from "react";
import {LinearArrowsArrowRightFromBracket} from "../icons/LinearArrowsArrowRightFromBracket.js";
const styles={linear:LinearArrowsArrowRightFromBracket};
function ArrowRightFromBracket({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowRightFromBracket};
