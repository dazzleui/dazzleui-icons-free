import {createElement} from "react";
import {LinearArrowsArrowSquareUpRight} from "../icons/LinearArrowsArrowSquareUpRight.js";
const styles={linear:LinearArrowsArrowSquareUpRight};
function ArrowSquareUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowSquareUpRight};
