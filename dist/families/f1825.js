import {createElement} from "react";
import {LinearArrowsCaretRightToLine} from "../icons/LinearArrowsCaretRightToLine.js";
const styles={linear:LinearArrowsCaretRightToLine};
function CaretRightToLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CaretRightToLine};
