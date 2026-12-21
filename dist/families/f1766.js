import {createElement} from "react";
import {LinearArrowsArrowDown} from "../icons/LinearArrowsArrowDown.js";
const styles={linear:LinearArrowsArrowDown};
function ArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowDown};
