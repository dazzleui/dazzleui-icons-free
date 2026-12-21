import {createElement} from "react";
import {LinearShapesDiceOne} from "../icons/LinearShapesDiceOne.js";
const styles={linear:LinearShapesDiceOne};
function DiceOne({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiceOne};
