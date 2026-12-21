import {createElement} from "react";
import {LinearArrowsArrowSquareUpLeft} from "../icons/LinearArrowsArrowSquareUpLeft.js";
const styles={linear:LinearArrowsArrowSquareUpLeft};
function ArrowSquareUpLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowSquareUpLeft};
