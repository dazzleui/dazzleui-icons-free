import {createElement} from "react";
import {LinearArrowsCornerLeftUp} from "../icons/LinearArrowsCornerLeftUp.js";
const styles={linear:LinearArrowsCornerLeftUp};
function CornerLeftUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CornerLeftUp};
