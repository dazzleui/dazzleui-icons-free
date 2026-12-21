import {createElement} from "react";
import {LinearCodingBracketsRound} from "../icons/LinearCodingBracketsRound.js";
const styles={linear:LinearCodingBracketsRound};
function BracketsRound({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BracketsRound};
