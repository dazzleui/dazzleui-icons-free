import {createElement} from "react";
import {LinearTextFormattingResizeHandle} from "../icons/LinearTextFormattingResizeHandle.js";
const styles={linear:LinearTextFormattingResizeHandle};
function ResizeHandle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ResizeHandle};
