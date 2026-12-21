import {createElement} from "react";
import {LinearArrowsArrowSquareDownLeft} from "../icons/LinearArrowsArrowSquareDownLeft.js";
const styles={linear:LinearArrowsArrowSquareDownLeft};
function ArrowSquareDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowSquareDownLeft};
