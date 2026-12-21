import {createElement} from "react";
import {LinearEditingSquareDots} from "../icons/LinearEditingSquareDots.js";
const styles={linear:LinearEditingSquareDots};
function SquareDots({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareDots};
