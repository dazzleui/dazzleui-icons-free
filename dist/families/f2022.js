import {createElement} from "react";
import {LinearBusinessMemoCheck} from "../icons/LinearBusinessMemoCheck.js";
const styles={linear:LinearBusinessMemoCheck};
function MemoCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MemoCheck};
