import {createElement} from "react";
import {LinearCodingCodeFork} from "../icons/LinearCodingCodeFork.js";
const styles={linear:LinearCodingCodeFork};
function CodeFork({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CodeFork};
