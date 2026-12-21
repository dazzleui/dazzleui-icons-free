import {createElement} from "react";
import {LinearTextFormattingSquareALock} from "../icons/LinearTextFormattingSquareALock.js";
const styles={linear:LinearTextFormattingSquareALock};
function SquareALock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareALock};
