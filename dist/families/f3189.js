import {createElement} from "react";
import {LinearShapesDiceTwo} from "../icons/LinearShapesDiceTwo.js";
const styles={linear:LinearShapesDiceTwo};
function DiceTwo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DiceTwo};
