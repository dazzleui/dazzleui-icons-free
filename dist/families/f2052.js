import {createElement} from "react";
import {LinearBusinessSquareUserCheck} from "../icons/LinearBusinessSquareUserCheck.js";
const styles={linear:LinearBusinessSquareUserCheck};
function SquareUserCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareUserCheck};
