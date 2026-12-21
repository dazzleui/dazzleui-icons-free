import {createElement} from "react";
import {LinearEditingDrawSquareT} from "../icons/LinearEditingDrawSquareT.js";
const styles={linear:LinearEditingDrawSquareT};
function DrawSquareT({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DrawSquareT};
