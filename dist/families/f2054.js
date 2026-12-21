import {createElement} from "react";
import {LinearBusinessTableTree} from "../icons/LinearBusinessTableTree.js";
const styles={linear:LinearBusinessTableTree};
function TableTree({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TableTree};
