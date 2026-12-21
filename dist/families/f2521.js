import {createElement} from "react";
import {LinearEditingSquareT} from "../icons/LinearEditingSquareT.js";
const styles={linear:LinearEditingSquareT};
function EditingSquareT({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {EditingSquareT};
