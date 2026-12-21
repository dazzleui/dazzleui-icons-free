import {createElement} from "react";
import {LinearCodingCodeCommit} from "../icons/LinearCodingCodeCommit.js";
const styles={linear:LinearCodingCodeCommit};
function CodeCommit({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CodeCommit};
