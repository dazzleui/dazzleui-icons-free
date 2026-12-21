import {createElement} from "react";
import {LinearArrowsArrowSquareUp} from "../icons/LinearArrowsArrowSquareUp.js";
const styles={linear:LinearArrowsArrowSquareUp};
function ArrowSquareUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowSquareUp};
