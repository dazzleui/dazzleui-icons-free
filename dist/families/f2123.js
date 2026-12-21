import {createElement} from "react";
import {LinearCodingBracketRoundRight} from "../icons/LinearCodingBracketRoundRight.js";
const styles={linear:LinearCodingBracketRoundRight};
function BracketRoundRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BracketRoundRight};
