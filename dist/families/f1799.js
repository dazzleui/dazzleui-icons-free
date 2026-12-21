import {createElement} from "react";
import {LinearArrowsArrowSquareDown} from "../icons/LinearArrowsArrowSquareDown.js";
const styles={linear:LinearArrowsArrowSquareDown};
function ArrowSquareDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowSquareDown};
