import {createElement} from "react";
import {LinearTextFormattingRightToLeftTextDirection} from "../icons/LinearTextFormattingRightToLeftTextDirection.js";
const styles={linear:LinearTextFormattingRightToLeftTextDirection};
function RightToLeftTextDirection({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RightToLeftTextDirection};
