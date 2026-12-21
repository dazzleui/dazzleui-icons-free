import {createElement} from "react";
import {LinearShapesDiceThree} from "../icons/LinearShapesDiceThree.js";
const styles={linear:LinearShapesDiceThree};
function DiceThree({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiceThree};
