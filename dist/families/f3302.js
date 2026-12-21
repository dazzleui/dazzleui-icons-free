import {createElement} from "react";
import {LinearTextFormattingMoveRight} from "../icons/LinearTextFormattingMoveRight.js";
const styles={linear:LinearTextFormattingMoveRight};
function MoveRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoveRight};
