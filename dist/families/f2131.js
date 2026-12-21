import {createElement} from "react";
import {LinearCodingCodeAlt} from "../icons/LinearCodingCodeAlt.js";
const styles={linear:LinearCodingCodeAlt};
function CodeAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CodeAlt};
