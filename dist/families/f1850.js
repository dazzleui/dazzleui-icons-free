import {createElement} from "react";
import {LinearArrowsCornerLeftDown} from "../icons/LinearArrowsCornerLeftDown.js";
const styles={linear:LinearArrowsCornerLeftDown};
function CornerLeftDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CornerLeftDown};
