import {createElement} from "react";
import {LinearCodingCodeCompare} from "../icons/LinearCodingCodeCompare.js";
const styles={linear:LinearCodingCodeCompare};
function CodeCompare({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CodeCompare};
