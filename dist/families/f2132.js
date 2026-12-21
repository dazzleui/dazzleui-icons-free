import {createElement} from "react";
import {LinearCodingCodeBranch} from "../icons/LinearCodingCodeBranch.js";
const styles={linear:LinearCodingCodeBranch};
function CodeBranch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CodeBranch};
