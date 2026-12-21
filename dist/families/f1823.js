import {createElement} from "react";
import {LinearArrowsCaretLeftToLine} from "../icons/LinearArrowsCaretLeftToLine.js";
const styles={linear:LinearArrowsCaretLeftToLine};
function CaretLeftToLine({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CaretLeftToLine};
