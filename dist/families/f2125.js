import {createElement} from "react";
import {LinearCodingBracketSquareRight} from "../icons/LinearCodingBracketSquareRight.js";
const styles={linear:LinearCodingBracketSquareRight};
function BracketSquareRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BracketSquareRight};
