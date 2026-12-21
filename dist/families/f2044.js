import {createElement} from "react";
import {LinearBusinessShredder} from "../icons/LinearBusinessShredder.js";
const styles={linear:LinearBusinessShredder};
function Shredder({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Shredder};
