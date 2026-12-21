import {createElement} from "react";
import {LinearCodingBracketsSquare} from "../icons/LinearCodingBracketsSquare.js";
const styles={linear:LinearCodingBracketsSquare};
function BracketsSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BracketsSquare};
