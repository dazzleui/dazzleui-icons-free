import {createElement} from "react";
import {LinearBusinessSquareCv} from "../icons/LinearBusinessSquareCv.js";
const styles={linear:LinearBusinessSquareCv};
function SquareCv({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareCv};
