import {createElement} from "react";
import {LinearCodingBracketRound} from "../icons/LinearCodingBracketRound.js";
const styles={linear:LinearCodingBracketRound};
function BracketRound({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BracketRound};
