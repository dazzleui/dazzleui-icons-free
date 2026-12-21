import {createElement} from "react";
import {LinearCodingBracketSquare} from "../icons/LinearCodingBracketSquare.js";
const styles={linear:LinearCodingBracketSquare};
function BracketSquare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BracketSquare};
