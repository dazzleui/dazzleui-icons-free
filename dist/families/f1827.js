import {createElement} from "react";
import {LinearArrowsCaretUp} from "../icons/LinearArrowsCaretUp.js";
const styles={linear:LinearArrowsCaretUp};
function CaretUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CaretUp};
